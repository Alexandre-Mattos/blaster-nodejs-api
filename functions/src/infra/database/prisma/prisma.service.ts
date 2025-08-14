import {env} from '@/tools/env';
import {PrismaClient, Prisma} from '@prisma/client';

export const DEFAULT_PAGE_SIZE = 10;

export interface IPaginationOptions {
  page: number;
  pageSize: number;
}

export interface IPaginationResult<T> {
  data: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

type PrismaModels = Omit<
  PrismaClient,
  | '$transaction'
  | '$queryRawUnsafe'
  | '$queryRaw'
  | '$on'
  | '$extends'
  | '$executeRawUnsafe'
  | '$executeRaw'
  | '$disconnect'
  | '$connect'
  | '$use'
  | '$runCommandRaw'
  | symbol
>;

export class PrismaService extends PrismaClient {
  private static instance: PrismaService;

  private constructor() {
    super({
      datasources: {
        db: {
          url: env('application.mongodb_url'),
        },
      },
      log: [],
      errorFormat: 'minimal',
    });
  }

  public static getInstance(): PrismaService {
    if (!PrismaService.instance) {
      PrismaService.instance = new PrismaService();
    }
    return PrismaService.instance;
  }

  public async paginate<T>(
    model: {findMany: Function; count: Function},
    args: Record<string, unknown> = {},
    options: IPaginationOptions = {page: 1, pageSize: DEFAULT_PAGE_SIZE},
  ): Promise<IPaginationResult<T>> {
    const page = Math.max(1, options.page);
    const pageSize = Math.max(1, options.pageSize);

    const totalItems = await model.count({
      where: args.where,
    });

    const totalPages = Math.ceil(totalItems / pageSize);

    const skip = (page - 1) * pageSize;
    const take = pageSize;

    const data = await model.findMany({
      ...args,
      skip,
      take,
    });

    return {
      data,
      page,
      pageSize,
      totalItems,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    };
  }

  public getModelRelations(modelName: keyof PrismaModels): string[] {
    try {
      const dmmf = Prisma.dmmf.datamodel.models.find(
        model => model.name.toLowerCase() === modelName.toLowerCase(),
      );

      if (!dmmf) {
        return [];
      }

      return dmmf.fields
        .filter(field => field.kind === 'object' || field.relationName)
        .map(field => field.name);
    } catch (error) {
      console.error('Erro ao acessar informações do modelo Prisma:', error);
      return [];
    }
  }

  public getRelatedModel(
    modelName: keyof PrismaModels,
    relationName: string,
  ): keyof PrismaModels | null {
    try {
      const dmmf = Prisma.dmmf.datamodel.models.find(
        model => model.name.toLowerCase() === modelName.toLowerCase(),
      );

      if (!dmmf) {
        return null;
      }

      const relationField = dmmf.fields.find(
        field =>
          field.name === relationName &&
          (field.kind === 'object' || field.relationName),
      );

      if (!relationField || !relationField.type) {
        return null;
      }

      return relationField.type as keyof PrismaModels;
    } catch (error) {
      console.error(
        'Erro ao acessar informações do modelo relacionado:',
        error,
      );
      return null;
    }
  }

  public getNestedModelRelations(
    modelName: keyof PrismaModels,
    relationPath: string,
  ): {
    isValid: boolean;
    relationChain: Array<{model: keyof PrismaModels; relation: string}>;
  } {
    const result = {
      isValid: true,
      relationChain: [] as Array<{model: keyof PrismaModels; relation: string}>,
    };

    let currentModel = modelName;

    const pathSegments = relationPath.split('.');

    for (const segment of pathSegments) {
      const modelRelations = this.getModelRelations(currentModel);

      if (!modelRelations.includes(segment)) {
        result.isValid = false;
        break;
      }

      result.relationChain.push({
        model: currentModel,
        relation: segment,
      });

      const nextModel = this.getRelatedModel(currentModel, segment);
      if (!nextModel) {
        if (segment !== pathSegments[pathSegments.length - 1]) {
          result.isValid = false;
        }
        break;
      }

      currentModel = nextModel;
    }

    return result;
  }

  public buildNestedIncludes(
    relationPath: string,
  ): Record<string, boolean | object> {
    if (!relationPath.includes('.')) {
      return {[relationPath]: true};
    }

    const segments = relationPath.split('.');
    let includeObj: Record<string, boolean | object> = {};

    let currentInclude: Record<string, boolean | object> | boolean = true;

    for (let i = segments.length - 1; i >= 0; i--) {
      includeObj = {
        [segments[i]]:
          i === segments.length - 1 ? true : {include: currentInclude},
      };
      currentInclude = includeObj;
    }

    return includeObj;
  }
  public mergeIncludes(
    ...includes: Record<string, boolean | object>[]
  ): Record<string, boolean | object> {
    const result: Record<string, boolean | object> = {};

    for (const include of includes) {
      for (const [key, value] of Object.entries(include)) {
        if (!result[key]) {
          result[key] = value;
        } else if (
          typeof value === 'object' &&
          typeof result[key] === 'object'
        ) {
          const valueAsRecord = value as Record<string, boolean | object>;
          const resultKeyAsRecord = result[key] as Record<
            string,
            boolean | object
          >;
          if (valueAsRecord.include && resultKeyAsRecord.include) {
            resultKeyAsRecord.include = this.mergeIncludes(
              resultKeyAsRecord.include as Record<string, boolean | object>,
              valueAsRecord.include as Record<string, boolean | object>,
            );
            result[key] = resultKeyAsRecord;
          }
        }
      }
    }

    return result;
  }

  public buildModelIncludes(
    modelName: keyof PrismaModels,
    includes?: string[],
  ): Record<string, boolean | object> | undefined {
    if (!includes || includes.length === 0) {
      return undefined;
    }

    let result = {};

    for (const path of includes) {
      const validation = this.getNestedModelRelations(modelName, path);

      if (validation.isValid) {
        const includeObj = this.buildNestedIncludes(path);
        result = this.mergeIncludes(result, includeObj);
      }
    }

    return Object.keys(result).length > 0 ? result : undefined;
  }
  async connect(): Promise<void> {
    try {
      await this.$connect();
      console.log('Connected to MongoDB via Prisma');
    } catch (error) {
      console.error('Error connecting to MongoDB:', error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    try {
      await this.$disconnect();
      console.log('Disconnected from MongoDB');
    } catch (error) {
      console.error('Error disconnecting from MongoDB:', error);
      throw error;
    }
  }
}

// Simple lazy loading to prevent connection during Firebase initialization
let _prismaInstance: PrismaService | null = null;

function getPrismaInstance(): PrismaService {
  if (!_prismaInstance) {
    _prismaInstance = PrismaService.getInstance();
  }
  return _prismaInstance;
}

export const prismaService = new Proxy({} as PrismaService, {
  get(target, prop) {
    const instance = getPrismaInstance();
    const value = (instance as unknown as Record<string, unknown>)[
      prop as string
    ];
    return typeof value === 'function' ? value.bind(instance) : value;
  },
});

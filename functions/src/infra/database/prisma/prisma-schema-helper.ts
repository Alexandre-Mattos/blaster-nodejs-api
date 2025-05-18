import {Prisma, PrismaClient} from '@prisma/client';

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

export function getModelRelations(modelName: keyof PrismaModels): string[] {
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

export function getRelatedModel(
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
    console.error('Erro ao acessar informações do modelo relacionado:', error);
    return null;
  }
}

export function getNestedModelRelations(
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
    const modelRelations = getModelRelations(currentModel);

    if (!modelRelations.includes(segment)) {
      result.isValid = false;
      break;
    }

    result.relationChain.push({
      model: currentModel,
      relation: segment,
    });

    const nextModel = getRelatedModel(currentModel, segment);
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

export function buildNestedIncludes(
  relationPath: string,
): Record<string, boolean | object> {
  if (!relationPath.includes('.')) {
    return {[relationPath]: true};
  }

  const segments = relationPath.split('.');
  let includeObj: Record<string, boolean | object> = {};

  // Começar pelo último nível e trabalhar para trás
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
export function mergeIncludes(
  ...includes: Record<string, boolean | object>[]
): Record<string, boolean | object> {
  const result: Record<string, boolean | object> = {};

  for (const include of includes) {
    for (const [key, value] of Object.entries(include)) {
      if (!result[key]) {
        result[key] = value;
      } else if (typeof value === 'object' && typeof result[key] === 'object') {
        const valueAsRecord = value as Record<string, boolean | object>;
        const resultKeyAsRecord = result[key] as Record<
          string,
          boolean | object
        >;
        if (valueAsRecord.include && resultKeyAsRecord.include) {
          resultKeyAsRecord.include = mergeIncludes(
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

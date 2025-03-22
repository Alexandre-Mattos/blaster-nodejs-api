import {env} from '@/tools/env';
import {PrismaClient} from '@prisma/client';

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

export class PrismaService extends PrismaClient {
  private static instance: PrismaService;

  private constructor() {
    super({
      datasources: {
        db: {
          url: env('application.mongodb_url'),
        },
      },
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

export const prismaService = PrismaService.getInstance();

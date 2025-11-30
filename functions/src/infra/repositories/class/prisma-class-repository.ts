import {ClassEntity} from '@/domain/entities/class/class.entity';
import {
  IClassFilter,
  IClassRepository,
} from '@/domain/repositories/class/class-repository.interface';
import {ClassPrismaMapper} from '@/infra/database/prisma/mapper/prisma-class.mapper';
import {
  prismaService,
  PrismaService,
} from '@/infra/database/prisma/prisma.service';
import {Prisma} from '@prisma/client';

export class PrismaClassRepository implements IClassRepository {
  private classRelations: string[];

  constructor(private readonly prismaService: PrismaService) {
    this.classRelations = this.prismaService.getModelRelations('class');
  }

  private buildFilter(filters: IClassFilter): Prisma.ClassWhereInput {
    const prismaFilters: Prisma.ClassWhereInput = {};

    if (filters.id) {
      prismaFilters.id = {
        in: Array.isArray(filters.id) ? filters.id : [filters.id],
      };
    }

    if (filters.userId) {
      prismaFilters.userId = filters.userId;
    }

    if (filters.studentId) {
      prismaFilters.studentId = filters.studentId;
    }

    if (filters.lessonId) {
      prismaFilters.lessonId = filters.lessonId;
    }

    if (filters.companyId) {
      prismaFilters.companyId = filters.companyId;
    }

    if (filters.status) {
      prismaFilters.status = {
        in: Array.isArray(filters.status) ? filters.status : [filters.status],
      };
    }

    if (filters.date) {
      prismaFilters.date = {
        equals: filters.date,
      };
    }

    return prismaFilters;
  }

  private buildIncludes(
    includes?: typeof this.classRelations,
  ): Prisma.ClassFindManyArgs['include'] | undefined {
    return this.prismaService.buildModelIncludes('class', includes);
  }

  async findById(id: string, includes?: string[]): Promise<ClassEntity | null> {
    const classEntity = await this.prismaService.class.findUnique({
      where: {id},
      include: this.buildIncludes(includes),
    });

    if (!classEntity) {
      return null;
    }

    return ClassPrismaMapper.toDomain(classEntity);
  }

  async findAll(
    filters?: IClassFilter,
    includes?: string[],
  ): Promise<ClassEntity[]> {
    const prismaArgs: Prisma.ClassFindManyArgs = {};

    if (filters) {
      prismaArgs.where = this.buildFilter(filters);

      if (includes) {
        prismaArgs.include = this.buildIncludes(includes);
      }
    }

    const classes = await this.prismaService.class.findMany({
      where: prismaArgs.where,
      include: prismaArgs.include,
    });

    return classes.map(classEntity => ClassPrismaMapper.toDomain(classEntity));
  }

  async create(classEntity: ClassEntity): Promise<boolean> {
    const createdClass = await this.prismaService.class.create({
      data: {
        ...ClassPrismaMapper.toPrisma(classEntity),
        id: classEntity.id,
      },
    });

    return !!createdClass;
  }

  async update(id: string, classEntity: ClassEntity): Promise<boolean> {
    const updateProps = ClassPrismaMapper.toPrisma(classEntity);

    const updatedClass = await this.prismaService.class.update({
      where: {id},
      data: updateProps,
    });

    return !!updatedClass;
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prismaService.class.update({
        where: {id},
        data: {
          deletedAt: new Date(),
          updatedAt: new Date(),
        },
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  async restore(id: string): Promise<boolean> {
    try {
      await this.prismaService.class.update({
        where: {id},
        data: {
          deletedAt: null,
          updatedAt: new Date(),
        },
      });
      return true;
    } catch (error) {
      return false;
    }
  }
}

export const classPrismaRepository = new PrismaClassRepository(prismaService);

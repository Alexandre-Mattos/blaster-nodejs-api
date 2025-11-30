import {LessonEntity} from '@/domain/entities/lesson/lesson.entity';
import {
  ILessonFilter,
  ILessonRepository,
} from '@/domain/repositories/lesson/lesson-repository.interface';
import {LessonPrismaMapper} from '@/infra/database/prisma/mapper/prisma-lesson.mapper';
import {
  prismaService,
  PrismaService,
} from '@/infra/database/prisma/prisma.service';
import {Prisma} from '@prisma/client';

export class PrismaLessonRepository implements ILessonRepository {
  private lessonRelations: string[];

  constructor(private readonly prismaService: PrismaService) {
    this.lessonRelations = this.prismaService.getModelRelations('lesson');
  }
  private buildFilter(filters: ILessonFilter): Prisma.LessonWhereInput {
    const prismaFilters: Prisma.LessonWhereInput = {};

    if (filters.id) {
      prismaFilters.id = {
        in: Array.isArray(filters.id) ? filters.id : [filters.id],
      };
    }

    if (filters.userId) {
      prismaFilters.userId = filters.userId;
    }

    if (filters.companyId) {
      prismaFilters.companyId = filters.companyId;
    }

    if (filters.level) {
      prismaFilters.level = filters.level;
    }

    if (filters.title) {
      prismaFilters.title = {
        contains: filters.title,
        mode: 'insensitive',
      };
    }

    return prismaFilters;
  }

  private buildIncludes(
    includes?: typeof this.lessonRelations,
  ): Prisma.LessonFindManyArgs['include'] | undefined {
    return this.prismaService.buildModelIncludes('lesson', includes);
  }

  async findById(
    id: string,
    includes?: string[],
  ): Promise<LessonEntity | null> {
    const lesson = await this.prismaService.lesson.findUnique({
      where: {id},
      include: this.buildIncludes(includes),
    });

    if (!lesson) {
      return null;
    }

    return LessonPrismaMapper.toDomain(lesson);
  }

  async findAll(
    filters?: ILessonFilter,
    includes?: string[],
  ): Promise<LessonEntity[]> {
    const prismaArgs: Prisma.LessonFindManyArgs = {};

    if (filters) {
      prismaArgs.where = this.buildFilter(filters);

      if (includes) {
        prismaArgs.include = this.buildIncludes(includes);
      }
    }

    const lessons = await this.prismaService.lesson.findMany({
      where: prismaArgs.where,
      include: prismaArgs.include,
    });

    return lessons.map(lesson => LessonPrismaMapper.toDomain(lesson));
  }

  async create(lesson: LessonEntity): Promise<boolean> {
    const createdLesson = await this.prismaService.lesson.create({
      data: {
        id: lesson.id,
        ...LessonPrismaMapper.toPrisma(lesson),
      },
    });

    return !!createdLesson;
  }

  async update(id: string, lesson: LessonEntity): Promise<boolean> {
    const updateProps = LessonPrismaMapper.toPrisma(lesson);

    const updatedLesson = await this.prismaService.lesson.update({
      where: {id},
      data: updateProps,
    });

    return !!updatedLesson;
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prismaService.lesson.update({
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
      await this.prismaService.lesson.update({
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

  async updateLastUsed(id: string, date: Date): Promise<boolean> {
    try {
      await this.prismaService.lesson.update({
        where: {id},
        data: {
          lastUsed: date,
          updatedAt: new Date(),
        },
      });
      return true;
    } catch (error) {
      return false;
    }
  }
}

export const lessonPrismaRepository = new PrismaLessonRepository(prismaService);

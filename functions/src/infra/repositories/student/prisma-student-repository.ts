import {StudentEntity} from '@/domain/entities/student/student.entity';
import {
  IStudentFilter,
  IStudentRepository,
} from '@/domain/repositories/student/student-repository.interface';
import {StudentPrismaMapper} from '@/infra/database/prisma/mapper/prisma-student.mapper';
import {
  prismaService,
  PrismaService,
} from '@/infra/database/prisma/prisma.service';
import {Prisma} from '@prisma/client';

export class PrismaStudentRepository implements IStudentRepository {
  private studentRelations: string[];

  constructor(private readonly prismaService: PrismaService) {
    this.studentRelations = this.prismaService.getModelRelations('student');
  }

  private buildFilter(filters: IStudentFilter): Prisma.StudentWhereInput {
    const prismaFilters: Prisma.StudentWhereInput = {};

    if (filters.id) {
      prismaFilters.id = {
        in: Array.isArray(filters.id) ? filters.id : [filters.id],
      };
    }

    if (filters.personId) {
      prismaFilters.personId = filters.personId;
    }

    if (filters.teacherId) {
      prismaFilters.teacherId = filters.teacherId;
    }

    if (filters.companyId) {
      prismaFilters.companyId = filters.companyId;
    }

    if (filters.level) {
      prismaFilters.level = filters.level;
    }

    return prismaFilters;
  }

  private buildIncludes(
    includes?: typeof this.studentRelations,
  ): Prisma.StudentFindManyArgs['include'] | undefined {
    return this.prismaService.buildModelIncludes('student', includes);
  }

  async findById(
    id: string,
    includes?: string[],
  ): Promise<StudentEntity | null> {
    const student = await this.prismaService.student.findUnique({
      where: {id},
      include: this.buildIncludes(includes),
    });

    if (!student) {
      return null;
    }

    return StudentPrismaMapper.toDomain(student);
  }

  async findAll(
    filters?: IStudentFilter,
    includes?: string[],
  ): Promise<StudentEntity[]> {
    const prismaArgs: Prisma.StudentFindManyArgs = {};

    if (filters) {
      prismaArgs.where = this.buildFilter(filters);

      if (includes) {
        prismaArgs.include = this.buildIncludes(includes);
      }
    }

    const students = await this.prismaService.student.findMany({
      where: prismaArgs.where,
      include: prismaArgs.include,
    });

    return students.map(student => StudentPrismaMapper.toDomain(student));
  }

  async create(student: StudentEntity): Promise<boolean> {
    const createdStudent = await this.prismaService.student.create({
      data: {
        id: student.id,
        ...StudentPrismaMapper.toPrisma(student),
      },
    });

    return !!createdStudent;
  }

  async update(id: string, student: StudentEntity): Promise<boolean> {
    const updateProps = StudentPrismaMapper.toPrisma(student);

    const updatedStudent = await this.prismaService.student.update({
      where: {id},
      data: updateProps,
    });

    return !!updatedStudent;
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prismaService.student.update({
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
      await this.prismaService.student.update({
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

export const studentPrismaRepository = new PrismaStudentRepository(
  prismaService,
);

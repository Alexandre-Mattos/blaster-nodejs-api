import {ClassEntity} from '@/domain/entities/class/class.entity';
import {Prisma, Class} from '@prisma/client';

type ClassWithRelations = Class & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
};

export class ClassPrismaMapper {
  static toDomain(raw: ClassWithRelations): ClassEntity {
    return new ClassEntity(
      {
        userId: raw.userId,
        studentId: raw.studentId,
        lessonId: raw.lessonId,
        companyId: raw.companyId,
        date: raw.date,
        time: raw.time,
        status: raw.status as ClassEntity['status'],
        googleEventId: raw.googleEventId || undefined,
        user: raw.user,
        student: raw.student,
        lesson: raw.lesson,
        company: raw.company,
        notes: raw.notes,
      },
      {
        id: raw.id,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
        deletedAt: raw.deletedAt,
      },
    );
  }

  static toPrisma(entity: ClassEntity): Prisma.ClassUncheckedCreateInput {
    return {
      id: entity.id,
      userId: entity.userId,
      studentId: entity.studentId,
      lessonId: entity.lessonId,
      companyId: entity.companyId,
      date: entity.date,
      time: entity.time,
      status: entity.status,
      googleEventId: entity.googleEventId,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      deletedAt: entity.deletedAt,
    };
  }
}

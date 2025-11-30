import {ClassEntity} from '@/domain/entities/class/class.entity';
import {Prisma, Class} from '@prisma/client';

export class ClassPrismaMapper {
  static toDomain(raw: Class & any): ClassEntity {
    return new ClassEntity(
      {
        userId: raw.userId,
        studentId: raw.studentId,
        lessonId: raw.lessonId,
        companyId: raw.companyId,
        date: raw.date,
        time: raw.time,
        status: raw.status,
        googleEventId: raw.googleEventId,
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
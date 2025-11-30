import {LessonEntity} from '@/domain/entities/lesson/lesson.entity';
import {Lesson} from '@prisma/client';

export class LessonPrismaMapper {
  static toDomain(raw: Lesson): LessonEntity {
    return new LessonEntity(
      {
        userId: raw.userId,
        companyId: raw.companyId,
        studentId: raw.studentId,
        title: raw.title,
        description: raw.description,
        level: raw.level,
        materials: raw.materials || [],
        lastUsed: raw.lastUsed,
      },
      {
        id: raw.id,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
        deletedAt: raw.deletedAt,
      },
    );
  }

  static toPrisma(entity: LessonEntity): Omit<Lesson, 'id'> {
    return {
      userId: entity.userId,
      studentId: entity.studentId,
      companyId: entity.companyId,
      title: entity.title,
      description: entity.description,
      level: entity.level,
      materials: entity.materials,
      lastUsed: entity.lastUsed,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      deletedAt: entity.deletedAt,
    };
  }
}

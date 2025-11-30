import {StudentEntity} from '@/domain/entities/student/student.entity';
import {Student} from '@prisma/client';

export class StudentPrismaMapper {
  static toDomain(raw: Student): StudentEntity {
    return new StudentEntity(
      {
        personId: raw.personId,
        teacherId: raw.teacherId,
        companyId: raw.companyId,
        level: raw.level,
        progress: raw.progress,
      },
      {
        id: raw.id,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
        deletedAt: raw.deletedAt,
      },
    );
  }

  static toPrisma(entity: StudentEntity): Omit<Student, 'id'> {
    return {
      personId: entity.personId,
      teacherId: entity.teacherId,
      companyId: entity.companyId,
      level: entity.level,
      progress: entity.progress,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      deletedAt: entity.deletedAt,
    };
  }
}

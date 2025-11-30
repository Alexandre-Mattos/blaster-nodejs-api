import {NoteEntity} from '@/domain/entities/note/note.entity';
import {Note} from '@prisma/client';

export class NotePrismaMapper {
  static toDomain(raw: Note): NoteEntity {
    return new NoteEntity(
      {
        userId: raw.userId,
        classId: raw.classId,
        studentId: raw.studentId,
        companyId: raw.companyId,
        content: raw.content,
      },
      {
        id: raw.id,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
        deletedAt: raw.deletedAt,
      },
    );
  }

  static toPrisma(entity: NoteEntity): Omit<Note, 'id'> {
    return {
      userId: entity.userId,
      classId: entity.classId,
      studentId: entity.studentId,
      companyId: entity.companyId,
      content: entity.content,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      deletedAt: entity.deletedAt,
    };
  }
}

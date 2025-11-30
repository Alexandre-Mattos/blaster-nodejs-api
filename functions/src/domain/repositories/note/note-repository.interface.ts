import {NoteEntity} from '@/domain/entities/note/note.entity';

export interface INoteFilter {
  id?: string | string[];
  userId?: string;
  classId?: string;
  studentId?: string;
  companyId?: string;
}

export interface INoteRepository {
  findById: (id: string, includes?: string[]) => Promise<NoteEntity | null>;
  findAll: (
    filters?: INoteFilter,
    includes?: string[],
  ) => Promise<NoteEntity[]>;
  create: (note: NoteEntity) => Promise<boolean>;
  update: (id: string, note: NoteEntity) => Promise<boolean>;
  delete: (id: string) => Promise<boolean>;
  restore: (id: string) => Promise<boolean>;
}

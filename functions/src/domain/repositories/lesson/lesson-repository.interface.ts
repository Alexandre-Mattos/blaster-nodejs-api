import {LessonEntity} from '@/domain/entities/lesson/lesson.entity';

export interface ILessonFilter {
  id?: string | string[];
  userId?: string;
  companyId?: string;
  studentId?: string;
  level?: string;
  title?: string;
}

export interface ILessonRepository {
  findById: (id: string, includes?: string[]) => Promise<LessonEntity | null>;
  findAll: (
    filters?: ILessonFilter,
    includes?: string[],
  ) => Promise<LessonEntity[]>;
  create: (lesson: LessonEntity) => Promise<boolean>;
  update: (id: string, lesson: LessonEntity) => Promise<boolean>;
  delete: (id: string) => Promise<boolean>;
  restore: (id: string) => Promise<boolean>;
  updateLastUsed: (id: string, date: Date) => Promise<boolean>;
}

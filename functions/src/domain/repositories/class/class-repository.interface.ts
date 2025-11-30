import {ClassEntity, ClassStatus} from '@/domain/entities/class/class.entity';

export interface IClassFilter {
  id?: string | string[];
  userId?: string;
  studentId?: string;
  lessonId?: string;
  companyId?: string;
  status?: ClassStatus[];
  date?: Date;
}

export interface IClassRepository {
  findById: (id: string, includes?: string[]) => Promise<ClassEntity | null>;
  findAll: (
    filters?: IClassFilter,
    includes?: string[],
  ) => Promise<ClassEntity[]>;
  create: (classEntity: ClassEntity) => Promise<boolean>;
  update: (id: string, classEntity: ClassEntity) => Promise<boolean>;
  delete: (id: string) => Promise<boolean>;
  restore: (id: string) => Promise<boolean>;
}

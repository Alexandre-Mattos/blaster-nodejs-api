import {StudentEntity} from '@/domain/entities/student/student.entity';

export interface IStudentFilter {
  id?: string | string[];
  personId?: string;
  teacherId?: string;
  companyId?: string;
  level?: string;
}

export interface IStudentRepository {
  findById: (id: string, includes?: string[]) => Promise<StudentEntity | null>;
  findAll: (
    filters?: IStudentFilter,
    includes?: string[],
  ) => Promise<StudentEntity[]>;
  create: (student: StudentEntity) => Promise<boolean>;
  update: (id: string, student: StudentEntity) => Promise<boolean>;
  delete: (id: string) => Promise<boolean>;
  restore: (id: string) => Promise<boolean>;
}

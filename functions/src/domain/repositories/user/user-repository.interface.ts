import {type UserEntity} from '@/domain/entities/user/user.entity';

export interface IUserFilter {
  id?: string | string[];
  email?: string | string[];
  companyId?: string;
  roleId?: string;
}

export interface IUserRepository {
  findById: (id: string, includes?: string[]) => Promise<UserEntity | null>;
  findByEmail: (
    email: string,
    includes?: string[],
  ) => Promise<UserEntity | null>;
  findAll: (
    filters?: IUserFilter,
    includes?: string[],
  ) => Promise<UserEntity[]>;
  create: (user: UserEntity) => Promise<boolean>;
  update: (id: string, user: UserEntity) => Promise<boolean>;
  delete: (id: string) => Promise<boolean>;
  restore: (id: string) => Promise<boolean>;
  addSubsidiary: (parentId: string, subsidiaryId: string) => Promise<boolean>;
  removeSubsidiary: (
    parentId: string,
    subsidiaryId: string,
  ) => Promise<boolean>;
  addCompany: (userId: string, companyId: string) => Promise<boolean>;
  removeCompany: (userId: string, companyId: string) => Promise<boolean>;
  updateLastAccess: (userId: string, lastAccessAt: Date) => Promise<boolean>;
}

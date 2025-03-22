import {type UserEntity} from '@/domain/entities/user/user.entity';

export interface IUserFilter {
  id?: string | string[];
  email?: string | string[];
}

export interface IUserRepository {
  findById: (id: string) => Promise<UserEntity | null>;
  findAll: (filters?: IUserFilter) => Promise<UserEntity[]>;
  create: (user: UserEntity) => Promise<boolean>;
  update: (id: string, user: UserEntity) => Promise<boolean>;
  delete: (id: string) => Promise<boolean>;
}

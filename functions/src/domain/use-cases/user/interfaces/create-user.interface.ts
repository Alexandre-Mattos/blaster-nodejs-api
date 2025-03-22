import {UserEntity} from '@/domain/entities/user/user.entity';

export interface ICreateUserRequest {
  email: string;
  password: string;
}

export interface ICreateUserResponse {
  user: UserEntity;
}

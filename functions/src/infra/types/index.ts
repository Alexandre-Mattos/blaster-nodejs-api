import {UserEntity} from '@/domain/entities/user/user.entity';

export interface AuthUser {
  userEntity: UserEntity;
  accessToken: string;
  ip: string;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      auth?: AuthUser;
    }
  }
}

export {};

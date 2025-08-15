import {UserEntity} from '@/domain/entities/user/user.entity';

// AuthUser interface
export interface AuthUser {
  userEntity: UserEntity;
  accessToken: string;
  ip: string;
}

// Express Request type augmentation
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      auth?: AuthUser;
    }
  }
}

// This export is needed to make this file a module
export {};

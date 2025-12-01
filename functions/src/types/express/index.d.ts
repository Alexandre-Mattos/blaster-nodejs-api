import {UserEntity} from '../../domain/entities/user/user.entity';

interface IAuthenticationData {
  user: UserEntity;
}

interface PolicyNames {
  [key: string]: string;
}

declare global {
  namespace Express {
    interface Request {
      isApiAuthenticated?: boolean;
      auth?: IAuthenticationData;
      isAuthorized?: (
        authorization: PolicyNames,
        goal?: unknown | null,
      ) => boolean;
      input?: (value: string) => unknown;
      files?: Record<
        string,
        | {
            mimeType: string;
            filename: string;
            stream: unknown;
            inputName: string;
            buffer: Buffer;
          }
        | {
            mimeType: string;
            filename: string;
            stream: unknown;
            inputName: string;
            buffer: Buffer;
          }[]
      >;
      validate?: (
        rules: Record<string, string[]>,
        names?: Record<string, string>,
        messages?: Record<string, string>,
      ) => void;
      rawBody?: unknown;
      all?: () => Record<string, unknown>;
    }

    interface Response {
      renderPdf?: (
        path: string,
        claims: unknown,
        additionalOptions?: unknown,
      ) => Promise<void>;
    }
  }
}

export {};

export abstract class IAuthenticationService {
  abstract loginWithEmailAndPassword: (
    email: string,
    password: string,
  ) => Promise<ICreateUserResponse>;
  abstract validateBearerToken: (
    bearerToken: string,
  ) => Promise<IFirebaseValidateBearerTokenUser>;
  abstract createUser: (
    userData: ICreateUserRequest,
  ) => Promise<ICreateUserResponse>;
  abstract changePassword: (request: ICreateUserRequest) => Promise<boolean>;
  abstract refreshToken: () => Promise<IRefreshTokenResponse | null>;
}

export interface ICreateUserRequest {
  email: string;
  password: string;
}

export interface ICreateUserResponse {
  bearerToken: string;
  refreshToken: string;
  expiresAt: string;
}

export interface IFirebaseValidateBearerTokenUser {
  uid: string;
  email?: string;
}

export interface IRefreshTokenResponse {
  bearerToken: string;
  expiresAt: string;
}

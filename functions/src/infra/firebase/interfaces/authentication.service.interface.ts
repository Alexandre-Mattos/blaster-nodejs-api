export abstract class IAuthenticationService {
  abstract loginWithEmailAndPassword: (
    email: string,
    password: string,
  ) => Promise<IAuthCreateUserResponse>;
  abstract validateBearerToken: (
    bearerToken: string,
  ) => Promise<IFirebaseValidateBearerTokenUser>;
  abstract createUser: (
    userData: IAuthCreateUserRequest,
  ) => Promise<IAuthCreateUserResponse>;
  abstract changePassword: (
    request: IAuthCreateUserRequest,
  ) => Promise<boolean>;
  abstract refreshToken: () => Promise<IRefreshTokenResponse | null>;
}

export interface IAuthCreateUserRequest {
  email: string;
  password: string;
}

export interface IAuthCreateUserResponse {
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

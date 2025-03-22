export interface ILoginRequest {
  email: string;
  password: string;
}

export interface ILoginResponse {
  bearerToken: string;
  refreshToken: string;
  expiresAt: string;
}

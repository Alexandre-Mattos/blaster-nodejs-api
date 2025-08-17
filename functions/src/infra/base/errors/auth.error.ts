import {BaseError} from './base.error';

export class AuthenticationError extends BaseError {
  constructor(message = 'Falha na autenticação') {
    super({
      name: 'AUTHENTICATION_ERROR',
      message,
      statusCode: 401,
    });
  }
}

export class InvalidCredentialsError extends BaseError {
  constructor(message = 'Email ou senha inválidos') {
    super({
      name: 'AUTHENTICATION_ERROR',
      message,
      statusCode: 401,
    });
  }
}

export class UserNotFoundError extends BaseError {
  constructor(message = 'Usuário não encontrado') {
    super({
      name: 'AUTHENTICATION_ERROR',
      message,
      statusCode: 401,
    });
  }
}

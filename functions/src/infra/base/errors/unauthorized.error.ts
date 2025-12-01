import {BaseError} from './base.error';

export class UnauthorizedError extends BaseError {
  constructor(message: string = 'Não autorizado') {
    super({
      name: 'AUTHENTICATION_ERROR',
      message,
      statusCode: 401,
    });
  }
}

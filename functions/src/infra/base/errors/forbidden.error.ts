import {BaseError} from './base.error';

export class ForbiddenError extends BaseError {
  constructor(message: string = 'Acesso proibido') {
    super({
      name: 'AUTHORIZATION_ERROR',
      message,
      statusCode: 403,
    });
  }
}

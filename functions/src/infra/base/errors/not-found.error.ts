import {BaseError} from './base.error';

export class NotFoundError extends BaseError {
  constructor(message: string = 'Recurso não encontrado') {
    super({
      name: 'NOT_FOUND',
      message,
      statusCode: 404,
    });
  }
}

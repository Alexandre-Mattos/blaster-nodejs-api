import {BaseError} from './base.error';

export class ConflictError extends BaseError {
  constructor(message: string = 'Conflito de recursos') {
    super({
      name: 'CONFLICT_ERROR',
      message,
      statusCode: 409,
    });
  }
}

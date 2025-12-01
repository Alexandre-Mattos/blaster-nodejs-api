import {BaseError} from './base.error';

export class ValidationError extends BaseError {
  constructor(message: string = 'Erro de validação', errors?: unknown[]) {
    super({
      name: 'VALIDATION_ERROR',
      message,
      statusCode: 400,
      errors,
    });
  }
}

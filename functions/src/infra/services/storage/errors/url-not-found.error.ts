import {BaseError} from '@/infra/base/errors';

export class UrlNotFoundError extends BaseError {
  constructor(message: string = 'URL do arquivo não encontrada') {
    super({
      name: 'URL_NOT_FOUND',
      message,
      statusCode: 404,
    });
  }
}

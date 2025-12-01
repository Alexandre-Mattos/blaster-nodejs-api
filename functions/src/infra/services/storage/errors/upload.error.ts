import {BaseError} from '@/infra/base/errors';

export class UploadError extends BaseError {
  constructor(message: string = 'Erro ao fazer upload do arquivo') {
    super({
      name: 'UPLOAD_ERROR',
      message,
      statusCode: 500,
    });
  }
}

import {BaseError} from './base.error';

export class LoginError extends BaseError {
  constructor() {
    super({
      name: 'LOGIN_ERROR',
      message:
        'Falha no login, por favor tentar novamente. Se o erro persistir, entre em contato com o suporte.',
      statusCode: 400,
    });
  }
}

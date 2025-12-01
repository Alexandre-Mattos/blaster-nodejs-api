export interface ErrorConfig {
  name: string;
  message: string;
  statusCode: number;
  errors?: unknown[];
}

export class BaseError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly errors?: unknown[];

  constructor(config: ErrorConfig) {
    super(config.message);
    this.name = config.name;
    this.statusCode = config.statusCode;
    this.code = config.name;
    this.errors = config.errors;
    Object.setPrototypeOf(this, BaseError.prototype);
  }
}

export class NotFoundError extends BaseError {
  constructor(message: string = 'Recurso não encontrado') {
    super({
      name: 'NotFoundError',
      message,
      statusCode: 404,
    });
  }
}

export class UnauthorizedError extends BaseError {
  constructor(message: string = 'Não autorizado') {
    super({
      name: 'UnauthorizedError',
      message,
      statusCode: 401,
    });
  }
}

export class ForbiddenError extends BaseError {
  constructor(message: string = 'Acesso proibido') {
    super({
      name: 'ForbiddenError',
      message,
      statusCode: 403,
    });
  }
}

export class ValidationError extends BaseError {
  constructor(message: string = 'Erro de validação', errors?: unknown[]) {
    super({
      name: 'ValidationError',
      message,
      statusCode: 400,
      errors,
    });
  }
}

export class ConflictError extends BaseError {
  constructor(message: string = 'Conflito de recursos') {
    super({
      name: 'ConflictError',
      message,
      statusCode: 409,
    });
  }
}

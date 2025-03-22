export class BaseError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number = 400,
    public readonly code?: string,
  ) {
    super(message);
    this.name = BaseError.name;
    Object.setPrototypeOf(this, BaseError.prototype);
  }
}

export class NotFoundError extends BaseError {
  constructor(message: string = 'Recurso não encontrado') {
    super(message, 404, 'NOT_FOUND');
    this.name = NotFoundError.name;
  }
}

export class UnauthorizedError extends BaseError {
  constructor(message: string = 'Não autorizado') {
    super(message, 401, 'UNAUTHORIZED');
    this.name = UnauthorizedError.name;
  }
}

export class ForbiddenError extends BaseError {
  constructor(message: string = 'Acesso proibido') {
    super(message, 403, 'FORBIDDEN');
    this.name = ForbiddenError.name;
  }
}

export class ValidationError extends BaseError {
  constructor(
    message: string = 'Erro de validação',
    public readonly errors?: unknown[],
  ) {
    super(message, 400, 'VALIDATION_ERROR');
    this.name = ValidationError.name;
  }
}

export class ConflictError extends BaseError {
  constructor(message: string = 'Conflito de recursos') {
    super(message, 409, 'CONFLICT');
    this.name = ConflictError.name;
  }
}

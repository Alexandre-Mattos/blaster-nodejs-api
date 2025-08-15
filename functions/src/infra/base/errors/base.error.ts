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

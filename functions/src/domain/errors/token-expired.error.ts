export class TokenExpiredError extends Error {
  constructor() {
    super('Token expirado ou inválido');
    this.name = 'TokenExpiredError';
  }
}

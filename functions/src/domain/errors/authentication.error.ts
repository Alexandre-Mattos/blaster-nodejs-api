export class AuthenticationError extends Error {
  constructor() {
    super('Usuário não autenticado');
    this.name = 'AuthenticationError';
  }
}

export class AuthorizationError extends Error {
  constructor(
    message = 'Acesso negado. Você não tem permissão para realizar esta ação.',
  ) {
    super(message);
    this.name = 'AuthorizationError';
  }
}

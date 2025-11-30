export class UserPoliciesNotAcceptedError extends Error {
  constructor() {
    super('Termos de uso e política de privacidade não aceitos');
    this.name = 'UserPoliciesNotAcceptedError';
  }
}

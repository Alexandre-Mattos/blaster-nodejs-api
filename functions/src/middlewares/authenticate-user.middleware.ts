import {Request, Response, NextFunction} from 'express';
import {
  authenticateUserWithBearerTokenUseCase,
  AuthenticateUserWithBearerTokenUseCase,
} from '../domain/use-cases/auth/authenticate-user-with-bearer-token.use-case';

export class AuthenticateUserMiddleware {
  constructor(
    private readonly authService: AuthenticateUserWithBearerTokenUseCase,
  ) {}

  public async handle(req: Request, res: Response, next: NextFunction) {
    req.auth = await this.authService.execute({
      bearerToken: req.headers.authorization,
      options: {
        validatePolicies: true,
      },
    });

    next();
  }
}

export const authenticateUserMiddleware = new AuthenticateUserMiddleware(
  authenticateUserWithBearerTokenUseCase,
);

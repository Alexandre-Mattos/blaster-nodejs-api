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
    if (!req.headers.authorization) {
      return res.status(401).json({message: 'Unauthorized'});
    }

    if (!req.headers['x-forwarded-for']) {
      return res.status(400).json({message: 'Bad Request'});
    }

    const result = await this.authService.execute({
      bearerToken: req.headers.authorization,
      options: {
        validatePolicies: true,
      },
    });

    req.auth = {
      userEntity: result.userEntity,
      accessToken: req.headers.authorization?.substring(7) || '',
      ip: Array.isArray(req.headers['x-forwarded-for'])
        ? req.headers['x-forwarded-for'][0]
        : req.headers['x-forwarded-for'] || '',
    };

    next();
  }
}

export const authenticateUserMiddleware = new AuthenticateUserMiddleware(
  authenticateUserWithBearerTokenUseCase,
);

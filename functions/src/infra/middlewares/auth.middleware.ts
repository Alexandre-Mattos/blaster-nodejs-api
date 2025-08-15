import {Request, Response, NextFunction} from 'express';
import {validateBearerTokenUseCase} from '@/domain/use-cases/auth/validate-bearer-token.use-case';
import '@/infra/types';

export function authenticateUserMiddleware(options?: {
  validatePolicies?: boolean;
  validateFinancial?: boolean;
}) {
  return async (
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      if (!request.ip) {
        const error = new Error('IP é inválido') as Error & {
          statusCode: number;
        };
        error.statusCode = 400;
        throw error;
      }

      const validateBearerTokenResponse =
        await validateBearerTokenUseCase.handle({
          bearerToken: request.headers.authorization ?? '',
          options,
        });

      request.auth = {
        userEntity: validateBearerTokenResponse.userEntity,
        accessToken: validateBearerTokenResponse.accessToken,
        ip: request.ip,
      };

      next();
    } catch (error: unknown) {
      const authError = error as Error & {statusCode?: number};
      if (!authError.statusCode && authError.message) {
        authError.statusCode = 401;
      }
      next(authError);
    }
  };
}

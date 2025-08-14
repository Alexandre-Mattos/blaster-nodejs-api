import {Request, Response, NextFunction} from 'express';
import {UserEntity} from '@/domain/entities/user/user.entity';
import {validateBearerTokenUseCase} from '@/domain/use-cases/auth/validate-bearer-token.use-case';

export interface AuthenticatedRequest extends Request {
  auth?: {
    userEntity: UserEntity;
    accessToken: string;
    ip: string;
  };
}

export function authenticateUserMiddleware(options?: {
  validatePolicies?: boolean;
  validateFinancial?: boolean;
}) {
  return async (
    request: AuthenticatedRequest,
    response: Response,
    next: NextFunction,
  ): Promise<void> => {
    if (!request.ip) {
      response.status(400).json({message: 'IP is invalid'});
      return;
    }

    const validateBearerTokenResponse = await validateBearerTokenUseCase.handle(
      {
        bearerToken: request.headers.authorization ?? '',
        options,
      },
    );

    request.auth = {
      userEntity: validateBearerTokenResponse.userEntity,
      accessToken: validateBearerTokenResponse.accessToken,
      ip: request.ip,
    };

    next();
  };
}

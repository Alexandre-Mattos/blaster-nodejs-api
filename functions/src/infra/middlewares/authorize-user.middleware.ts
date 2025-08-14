import {Response, NextFunction} from 'express';
import {authorizeUserUseCase} from '@/domain/use-cases/auth/authorize-user.use-case';
import {AuthenticatedRequest} from './auth.middleware';

export function authorizeUserMiddleware(
  module: string,
  action: string | string[],
) {
  return async (
    request: AuthenticatedRequest,
    response: Response,
    next: NextFunction,
  ): Promise<void> => {
    if (!request.auth?.userEntity) {
      response.status(401).json({
        error: 'Usuário não autenticado',
      });
      return;
    }

    try {
      authorizeUserUseCase.execute({
        userEntity: request.auth.userEntity,
        module,
        action: Array.isArray(action) ? action : [action],
      });

      next();
    } catch (error) {
      response.status(403).json({
        error: error instanceof Error ? error.message : 'Acesso negado',
      });
    }
  };
}

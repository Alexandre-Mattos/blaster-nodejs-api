import {Request, Response, NextFunction} from 'express';
import {firebaseAuthService} from '@/infra/firebase/firebase-authentication.service';

interface AuthenticatedRequest extends Request {
  user?: {
    uid: string;
    email?: string;
  };
}

export const authUserMiddleware = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Token de autorização não fornecido ou inválido',
    });
  }

  const token = authHeader.split(' ')[1];
  const userData = await firebaseAuthService.validateBearerToken(token);

  req.user = userData;

  return next();
};
export type {AuthenticatedRequest};

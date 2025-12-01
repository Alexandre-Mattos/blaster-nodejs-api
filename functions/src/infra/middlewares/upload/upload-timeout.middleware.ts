import {Request, Response, NextFunction} from 'express';

/**
 * Middleware para configurar timeouts mais longos em rotas de upload
 */
export const uploadTimeoutMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  req.setTimeout(600000);
  res.setTimeout(600000);
  res.setHeader('Keep-Alive', 'timeout=600, max=1000');
  res.setHeader('Connection', 'keep-alive');

  next();
};

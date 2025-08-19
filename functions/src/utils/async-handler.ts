import {Request, Response, NextFunction} from 'express';

export type AsyncController = (
  req: Request,
  res: Response,
  next?: NextFunction,
) => Promise<Response | void>;

/**
 * Wrapper para capturar erros assíncronos em controllers
 * e repassar para o middleware de tratamento de erro
 */
export const asyncHandler = (controller: AsyncController) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await controller(req, res, next);
    } catch (error) {
      next(error);
    }
  };
};

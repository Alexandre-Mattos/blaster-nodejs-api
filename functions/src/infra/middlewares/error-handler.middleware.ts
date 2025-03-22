import {Request, Response} from 'express';
import {LoggerService} from '../logger/logger.service';
import {env} from '@/tools/env';

export interface AppError extends Error {
  statusCode?: number;
  code?: string;
}

export function errorHandler(err: AppError, req: Request, res: Response) {
  LoggerService.error(`[Error] ${err.message}`, {
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  const statusCode = err.statusCode ?? 500;

  const message = statusCode === 500 ? 'Erro interno do servidor' : err.message;

  return res.status(statusCode).json({
    status: 'error',
    message,
    code: err.code,
    ...(env('environment') !== 'production' && {stack: err.stack}),
  });
}

export function notFoundHandler(req: Request, res: Response) {
  return res.status(404).json({
    status: 'error',
    message: `Rota não encontrada: ${req.method} ${req.path}`,
  });
}

export function createError(
  message: string,
  statusCode: number,
  code?: string,
): AppError {
  const error = new Error(message) as AppError;
  error.statusCode = statusCode;
  error.code = code;
  return error;
}

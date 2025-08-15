import {Request, Response, NextFunction} from 'express';
import {LoggerService} from '../logger/logger.service';
import {env} from '@/tools/env';
import {ValidationError} from '@/infra/base/errors';
import {ZodError} from 'zod';

export interface AppError extends Error {
  statusCode?: number;
  code?: string;
}

export interface IErrorHandlerResponse {
  type: string;
  message: string;
  errors?: Array<{
    field?: string;
    message: string;
  }>;
  context?: unknown;
  stack?:
    | string
    | {
        code: string;
        message: string;
        trace?: string;
      };
}

export class ErrorHandlerMiddleware {
  public handle(
    error: Error,
    request: Request,
    response: Response,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _next: NextFunction,
  ) {
    const {code, type, message, errors, stack, context} =
      this.getErrorData(error);

    LoggerService.error(`[${type}] ${message}`, {
      stack,
      path: request.path,
      method: request.method,
      errors,
      context,
    });

    const responseData: IErrorHandlerResponse = {
      type,
      message,
      errors,
    };

    if (env('environment') !== 'production') {
      responseData.context = context;
      responseData.stack = stack;
    }

    response.status(code).json(responseData);
  }

  private getErrorData(error: Error): {
    code: number;
    type: string;
    message: string;
    errors?: Array<{field?: string; message: string}>;
    stack?: string;
    context?: unknown;
  } {
    // Erro customizado da aplicação (BaseError)
    if (error instanceof ValidationError) {
      return {
        code: error.statusCode,
        type: error.name, // Usa o name padronizado
        message: error.message,
        errors: error.errors as Array<{field?: string; message: string}>,
        stack: error.stack,
      };
    }

    // Outros tipos de BaseError
    if ('statusCode' in error && 'code' in error) {
      const baseError = error as Error & {
        statusCode: number;
        code: string;
        name: string;
        errors?: unknown[];
      };
      return {
        code: baseError.statusCode,
        type: baseError.name || baseError.code, // Usa o name padronizado
        message: baseError.message,
        errors: baseError.errors as Array<{field?: string; message: string}>,
        stack: baseError.stack,
      };
    }

    // Erro de validação do Zod
    if (error instanceof ZodError) {
      return {
        code: 400,
        type: 'VALIDATION_ERROR',
        message: 'Dados inválidos',
        errors: error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message,
        })),
        stack: error.stack,
      };
    }

    // Erro de autenticação do Firebase
    if (
      error.message.includes('auth/') ||
      error.message.includes('Unauthorized') ||
      error.message.includes('Token') ||
      error.message.includes('authentication')
    ) {
      return {
        code: 401,
        type: 'AUTHENTICATION_ERROR',
        message: 'Token de autenticação inválido ou expirado',
        stack: error.stack,
      };
    }

    // Erro genérico com statusCode
    const appError = error as AppError;
    if (appError.statusCode) {
      return {
        code: appError.statusCode,
        type:
          appError.statusCode === 401
            ? 'AUTHENTICATION_ERROR'
            : appError.statusCode === 403
              ? 'AUTHORIZATION_ERROR'
              : appError.statusCode === 404
                ? 'NOT_FOUND'
                : 'APP_ERROR',
        message: appError.message,
        stack: appError.stack,
      };
    }

    // Erro interno do servidor
    return {
      code: 500,
      type: 'INTERNAL_SERVER_ERROR',
      message:
        env('environment') === 'production'
          ? 'Erro interno do servidor'
          : error.message,
      stack: error.stack,
    };
  }
}

export const errorHandlerMiddleware = new ErrorHandlerMiddleware();

// Função para manter compatibilidade
export function errorHandler(
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  errorHandlerMiddleware.handle(err, req, res, next);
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

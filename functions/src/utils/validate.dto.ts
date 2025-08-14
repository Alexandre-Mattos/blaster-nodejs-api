import {ZodSchema} from 'zod';
import {ValidationError} from '@/infra/base/errors/base.error';

export function validateDTO<T>(schema: ZodSchema<T>, data: unknown): T {
  const result = schema.safeParse(data);

  if (!result.success) {
    const errors = result.error.errors.map(err => ({
      path: err.path.join('.'),
      message: err.message,
    }));

    console.log('ValidationError details:', JSON.stringify(errors, null, 2));
    throw new ValidationError('Erro de validação', errors);
  }

  return result.data;
}

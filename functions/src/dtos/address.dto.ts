import {z} from 'zod';

export const CreateAddressDTO = z.object({
  personId: z.string().uuid('ID da pessoa inválido'),
  street: z.string().min(2, 'Rua deve ter pelo menos 2 caracteres'),
  number: z.string().min(1, 'Número é obrigatório'),
  complement: z.string().optional(),
  neighborhood: z.string().min(2, 'Bairro deve ter pelo menos 2 caracteres'),
  city: z.string().min(2, 'Cidade deve ter pelo menos 2 caracteres'),
  state: z.string().min(2, 'Estado deve ter pelo menos 2 caracteres'),
  country: z.string().min(2, 'País deve ter pelo menos 2 caracteres'),
  zipCode: z.string().min(5, 'CEP deve ter pelo menos 5 caracteres'),
  isMain: z.boolean().transform(value => value ?? false),
});

export type CreateAddressInput = z.infer<typeof CreateAddressDTO>;

export const UpdateAddressDTO = z.object({
  street: z.string().min(2, 'Rua deve ter pelo menos 2 caracteres').optional(),
  number: z.string().min(1, 'Número é obrigatório').optional(),
  complement: z.string().optional(),
  neighborhood: z
    .string()
    .min(2, 'Bairro deve ter pelo menos 2 caracteres')
    .optional(),
  city: z.string().min(2, 'Cidade deve ter pelo menos 2 caracteres').optional(),
  state: z
    .string()
    .min(2, 'Estado deve ter pelo menos 2 caracteres')
    .optional(),
  country: z
    .string()
    .min(2, 'País deve ter pelo menos 2 caracteres')
    .optional(),
  zipCode: z.string().min(5, 'CEP deve ter pelo menos 5 caracteres').optional(),
  isMain: z.boolean().optional(),
});

export type UpdateAddressInput = z.infer<typeof UpdateAddressDTO>;

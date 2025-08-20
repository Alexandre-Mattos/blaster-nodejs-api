import {z} from 'zod';

export const CreateUserDTO = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
  companyId: z.string().uuid('ID da empresa inválido'),
  subsidiaryId: z.string().uuid('ID da filial inválido').optional(),
  roleId: z.string().uuid('ID do papel inválido'),
});

export type CreateUserInput = z.infer<typeof CreateUserDTO>;

export const UserFilterDTO = z.object({
  email: z.string().optional(),
  roleId: z.string().uuid('ID do papel inválido').optional(),
  isActive: z.coerce.boolean().optional(),
});

export type UserFilterInput = z.infer<typeof UserFilterDTO>;

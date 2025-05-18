import {z} from 'zod';
import {CreatePersonDTO} from '@/dtos/person.dto';

export const createUserSchema = z.object({
  // Campos básicos do usuário
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
  companyId: z.string().uuid('ID da empresa inválido'),
  roleId: z.string().uuid('ID do papel inválido'),

  person: CreatePersonDTO.omit({companyId: true}),
});

export type CreateUserDTO = z.infer<typeof createUserSchema>;

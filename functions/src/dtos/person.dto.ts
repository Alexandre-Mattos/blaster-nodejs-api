import {z} from 'zod';

export const CreatePersonDTO = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  document: z.string().min(11, 'Documento deve ter pelo menos 11 caracteres'),
  birthDate: z.date().optional(),
  gender: z.string().optional(),
  nationality: z.string().optional(),
  maritalStatus: z.string().optional(),
  occupation: z.string().optional(),
  companyId: z.string().uuid('ID da empresa inválido'),
});

export type CreatePersonInput = z.infer<typeof CreatePersonDTO>;

export const UpdatePersonDTO = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').optional(),
  document: z
    .string()
    .min(11, 'Documento deve ter pelo menos 11 caracteres')
    .optional(),
  birthDate: z.date().optional(),
  gender: z.string().optional(),
  nationality: z.string().optional(),
  maritalStatus: z.string().optional(),
  occupation: z.string().optional(),
});

export type UpdatePersonInput = z.infer<typeof UpdatePersonDTO>;

export const PersonFilterDTO = z.object({
  name: z.string().optional(),
  document: z.string().optional(),
  companyId: z.string().uuid('ID da empresa inválido').optional(),
});

export type PersonFilterInput = z.infer<typeof PersonFilterDTO>;

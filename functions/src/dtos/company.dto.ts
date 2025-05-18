import {z} from 'zod';

export const CreateCompanyDTO = z.object({
  corporateName: z
    .string()
    .min(3, 'Nome corporativo deve ter pelo menos 3 caracteres'),
  fantasyName: z
    .string()
    .min(2, 'Nome fantasia deve ter pelo menos 2 caracteres'),
  document: z.string().min(11, 'Documento deve ter pelo menos 11 caracteres'),
  isActive: z.boolean().optional().default(true),
  isMainCompany: z.boolean().optional().default(false),
});

export type CreateCompanyInput = z.infer<typeof CreateCompanyDTO>;

export const UpdateCompanyDTO = z.object({
  corporateName: z
    .string()
    .min(3, 'Nome corporativo deve ter pelo menos 3 caracteres')
    .optional(),
  fantasyName: z
    .string()
    .min(2, 'Nome fantasia deve ter pelo menos 2 caracteres')
    .optional(),
  document: z
    .string()
    .min(11, 'Documento deve ter pelo menos 11 caracteres')
    .optional(),
  isActive: z.boolean().optional(),
  isMainCompany: z.boolean().optional(),
});

export type UpdateCompanyInput = z.infer<typeof UpdateCompanyDTO>;

export const AddSubsidiaryDTO = z.object({
  parentId: z.string().uuid('ID da empresa principal inválido'),
  subsidiary: z.object({
    corporateName: z
      .string()
      .min(3, 'Nome corporativo deve ter pelo menos 3 caracteres'),
    fantasyName: z
      .string()
      .min(2, 'Nome fantasia deve ter pelo menos 2 caracteres'),
    document: z.string().min(11, 'Documento deve ter pelo menos 11 caracteres'),
    isActive: z.boolean().optional().default(true),
  }),
});

export type AddSubsidiaryInput = z.infer<typeof AddSubsidiaryDTO>;

export const RemoveSubsidiaryDTO = z.object({
  parentId: z.string().uuid('ID da empresa principal inválido'),
  subsidiaryId: z.string().uuid('ID da subsidiária inválido'),
});

export type RemoveSubsidiaryInput = z.infer<typeof RemoveSubsidiaryDTO>;

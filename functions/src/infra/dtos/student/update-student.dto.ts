import {z} from 'zod';

export const updateStudentSchema = z.object({
  personId: z.string().uuid('ID da pessoa inválido').optional(),
  teacherId: z.string().uuid('ID do professor inválido').optional(),
  companyId: z.string().uuid('ID da empresa inválido').optional(),
  level: z.string().min(1, 'Nível é obrigatório').optional(),
  progress: z.string().min(1, 'Progresso é obrigatório').optional(),
});

export type UpdateStudentDTO = z.infer<typeof updateStudentSchema>;

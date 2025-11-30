import {z} from 'zod';

export const createStudentSchema = z.object({
  personId: z.string().uuid('ID da pessoa inválido'),
  teacherId: z.string().uuid('ID do professor inválido'),
  companyId: z.string().uuid('ID da empresa inválido'),
  level: z.string().min(1, 'Nível é obrigatório'),
  progress: z.string().min(1, 'Progresso é obrigatório'),
});

export type CreateStudentDTO = z.infer<typeof createStudentSchema>;

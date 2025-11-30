import {z} from 'zod';

export const updateLessonSchema = z.object({
  userId: z.string().uuid('ID do usuário inválido').optional(),
  companyId: z.string().uuid('ID da empresa inválido').optional(),
  title: z.string().min(1, 'Título é obrigatório').optional(),
  description: z.string().min(1, 'Descrição é obrigatória').optional(),
  level: z.string().min(1, 'Nível é obrigatório').optional(),
  materials: z.array(z.string()).optional(),
  lastUsed: z.date().nullable().optional(),
});

export type UpdateLessonDTO = z.infer<typeof updateLessonSchema>;

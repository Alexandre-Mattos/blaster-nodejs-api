import {z} from 'zod';

export const createLessonSchema = z.object({
  userId: z.string().uuid('ID do usuário inválido'),
  studentId: z.string().uuid('ID do estudante inválido'),
  companyId: z.string().uuid('ID da empresa inválido'),
  title: z.string().min(1, 'Título é obrigatório'),
  description: z.string().min(1, 'Descrição é obrigatória'),
  level: z.string().min(1, 'Nível é obrigatório'),
  materials: z.array(z.string()).default([]),
});

export type CreateLessonDTO = z.infer<typeof createLessonSchema>;

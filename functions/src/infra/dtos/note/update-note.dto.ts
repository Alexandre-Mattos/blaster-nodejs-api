import {z} from 'zod';

export const updateNoteSchema = z.object({
  userId: z.string().uuid('ID do usuário inválido').optional(),
  classId: z.string().uuid('ID da aula inválido').optional(),
  studentId: z.string().uuid('ID do estudante inválido').optional(),
  companyId: z.string().uuid('ID da empresa inválido').optional(),
  content: z.string().optional(),
});

export type UpdateNoteDTO = z.infer<typeof updateNoteSchema>;

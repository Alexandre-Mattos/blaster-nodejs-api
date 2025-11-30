import {z} from 'zod';

export const createNoteSchema = z.object({
  userId: z.string().uuid('ID do usuário inválido'),
  classId: z.string().uuid('ID da aula inválido'),
  studentId: z.string().uuid('ID do estudante inválido'),
  companyId: z.string().uuid('ID da empresa inválido'),
  content: z.string(),
});

export type CreateNoteDTO = z.infer<typeof createNoteSchema>;

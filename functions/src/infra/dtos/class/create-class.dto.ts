import {ClassStatus} from '@/domain/entities/class/class.entity';
import {z} from 'zod';

export const createClassSchema = z.object({
  userId: z.string().uuid('ID do usuário inválido'),
  studentId: z.string().uuid('ID do estudante inválido'),
  lessonId: z.string().uuid('ID da lição inválido'),
  companyId: z.string().uuid('ID da empresa inválido'),
  date: z.date({
    required_error: 'Data é obrigatória',
    invalid_type_error: 'Data inválida',
  }),
  time: z
    .string()
    .regex(
      /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/,
      'Formato de hora inválido (HH:MM)',
    ),
  status: z.nativeEnum(ClassStatus),
  googleEventId: z.string().optional(),
});

export type CreateClassDTO = z.infer<typeof createClassSchema>;

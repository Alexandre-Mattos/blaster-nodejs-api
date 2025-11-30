import {ClassStatus} from '@/domain/entities/class/class.entity';
import {z} from 'zod';

export const updateClassSchema = z.object({
  userId: z.string().uuid('ID do usuário inválido').optional(),
  studentId: z.string().uuid('ID do estudante inválido').optional(),
  lessonId: z.string().uuid('ID da lição inválido').nullable().optional(),
  companyId: z.string().uuid('ID da empresa inválido').optional(),
  date: z
    .string()
    .refine(val => !isNaN(Date.parse(val)), {
      message: 'Data inválida',
    })
    .optional(),
  time: z
    .string()
    .regex(
      /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/,
      'Formato de hora inválido (HH:MM)',
    )
    .optional(),
  status: z.nativeEnum(ClassStatus).optional(),
  googleEventId: z.string().optional(),
});

export type UpdateClassDTO = z.infer<typeof updateClassSchema>;

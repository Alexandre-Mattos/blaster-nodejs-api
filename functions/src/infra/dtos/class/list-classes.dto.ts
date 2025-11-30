import {z} from 'zod';
import {ClassStatus} from '@/domain/entities/class/class.entity';

export const listClassesSchema = z.object({
  userId: z.string().uuid().optional(),
  studentId: z.string().uuid().optional(),
  lessonId: z.string().uuid().optional(),
  companyId: z.string().uuid().optional(),
  status: z.array(z.nativeEnum(ClassStatus)).optional(),
  dateFrom: z.string().datetime().optional(),
  dateTo: z.string().datetime().optional(),
});

export type ListClassesDTO = z.infer<typeof listClassesSchema>;

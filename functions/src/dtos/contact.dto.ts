import {ContactType} from '@/domain/entities/person/contact.entity';
import {z} from 'zod';

export const CreateContactDTO = z.object({
  personId: z.string().uuid('ID da pessoa inválido'),
  type: z.nativeEnum(ContactType),
  value: z.string().min(1, 'Valor é obrigatório'),
  isMain: z.boolean().transform(value => value ?? false),
});

export type CreateContactInput = z.infer<typeof CreateContactDTO>;

export const UpdateContactDTO = z.object({
  type: z.nativeEnum(ContactType).optional(),
  value: z.string().min(1, 'Valor é obrigatório').optional(),
  isMain: z.boolean().optional(),
});

export type UpdateContactInput = z.infer<typeof UpdateContactDTO>;

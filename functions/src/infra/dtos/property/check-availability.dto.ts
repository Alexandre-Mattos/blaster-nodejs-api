import {z} from 'zod';

export const checkAvailabilitySchema = z.object({
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  excludeBookingId: z.string().uuid('ID da reserva inválido').optional(),
});

export type CheckAvailabilityDTO = z.infer<typeof checkAvailabilitySchema>;

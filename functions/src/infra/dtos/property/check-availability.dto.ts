import {z} from 'zod';

export const checkAvailabilitySchema = z
  .object({
    propertyId: z.string().uuid('ID da propriedade inválido'),
    checkInDate: z
      .string()
      .refine(
        date => !isNaN(Date.parse(date)),
        'Data de check-in inválida. Use formato ISO (YYYY-MM-DD)',
      ),
    checkOutDate: z
      .string()
      .refine(
        date => !isNaN(Date.parse(date)),
        'Data de check-out inválida. Use formato ISO (YYYY-MM-DD)',
      ),
    excludeBookingId: z.string().uuid('ID da reserva inválido').optional(),
  })
  .refine(
    data => {
      const checkIn = new Date(data.checkInDate);
      const checkOut = new Date(data.checkOutDate);
      return checkOut > checkIn;
    },
    {
      message: 'Data de check-out deve ser posterior à data de check-in',
      path: ['checkOutDate'],
    },
  );

export type CheckAvailabilityDTO = z.infer<typeof checkAvailabilitySchema>;

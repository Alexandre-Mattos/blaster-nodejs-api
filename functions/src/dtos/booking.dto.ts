import {z} from 'zod';
import {
  BookingStatus,
  PaymentStatus,
} from '@/domain/entities/booking/booking.enums';

export const CreateBookingDTO = z.object({
  propertyId: z.string().min(1, 'ID da propriedade é obrigatório'),
  guestPersonId: z.string().min(1, 'ID do hóspede é obrigatório'),
  companyId: z.string().min(1, 'ID da empresa é obrigatório'),
  checkInDate: z.coerce.date(),
  checkOutDate: z.coerce.date(),
  checkInTime: z.string().optional(),
  checkOutTime: z.string().optional(),
  guests: z.number().min(1, 'Número de hóspedes deve ser maior que 0'),
  totalAmount: z.number().positive('Valor total deve ser positivo'),
  cleaningFee: z.number().positive().optional(),
  securityDeposit: z.number().positive().optional(),
  status: z.nativeEnum(BookingStatus),
  paymentStatus: z.nativeEnum(PaymentStatus),
  specialRequests: z.string().optional(),
  notes: z.string().optional(),
});

export const UpdateBookingDTO = z.object({
  checkInDate: z.coerce.date().optional(),
  checkOutDate: z.coerce.date().optional(),
  checkInTime: z.string().optional(),
  checkOutTime: z.string().optional(),
  guests: z.number().min(1).optional(),
  totalAmount: z.number().positive().optional(),
  cleaningFee: z.number().positive().optional(),
  securityDeposit: z.number().positive().optional(),
  status: z.nativeEnum(BookingStatus).optional(),
  paymentStatus: z.nativeEnum(PaymentStatus).optional(),
  specialRequests: z.string().optional(),
  notes: z.string().optional(),
});

export const BookingFilterDTO = z.object({
  propertyId: z.string().optional(),
  guestPersonId: z.string().optional(),
  companyId: z.string().optional(),
  status: z.nativeEnum(BookingStatus).optional(),
  paymentStatus: z.nativeEnum(PaymentStatus).optional(),
  checkInDateFrom: z.coerce.date().optional(),
  checkInDateTo: z.coerce.date().optional(),
  checkOutDateFrom: z.coerce.date().optional(),
  checkOutDateTo: z.coerce.date().optional(),
});

export const CancelBookingDTO = z.object({
  bookingId: z.string().min(1, 'ID da reserva é obrigatório'),
  reason: z.string().optional(),
});

export const ConfirmBookingDTO = z.object({
  bookingId: z.string().min(1, 'ID da reserva é obrigatório'),
});

export const CheckInBookingDTO = z.object({
  bookingId: z.string().min(1, 'ID da reserva é obrigatório'),
  time: z.string().optional(),
});

export const CheckOutBookingDTO = z.object({
  bookingId: z.string().min(1, 'ID da reserva é obrigatório'),
  time: z.string().optional(),
});

export const FindConflictingBookingsDTO = z.object({
  propertyId: z.string().min(1, 'ID da propriedade é obrigatório'),
  checkInDate: z.coerce.date(),
  checkOutDate: z.coerce.date(),
  excludeBookingId: z.string().optional(),
});

export type CreateBookingInput = z.infer<typeof CreateBookingDTO>;
export type UpdateBookingInput = z.infer<typeof UpdateBookingDTO>;
export type BookingFilterInput = z.infer<typeof BookingFilterDTO>;
export type CancelBookingInput = z.infer<typeof CancelBookingDTO>;
export type ConfirmBookingInput = z.infer<typeof ConfirmBookingDTO>;
export type CheckInBookingInput = z.infer<typeof CheckInBookingDTO>;
export type CheckOutBookingInput = z.infer<typeof CheckOutBookingDTO>;
export type FindConflictingBookingsInput = z.infer<
  typeof FindConflictingBookingsDTO
>;

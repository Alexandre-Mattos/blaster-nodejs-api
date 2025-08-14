import {z} from 'zod';
import {
  PropertyType,
  RentalType,
} from '@/domain/entities/property/property.enums';

export const CreatePropertyDTO = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  description: z.string().optional(),
  propertyType: z.nativeEnum(PropertyType, {
    required_error: 'Tipo de propriedade é obrigatório',
  }),
  rentalType: z.nativeEnum(RentalType, {
    required_error: 'Tipo de aluguel é obrigatório',
  }),
  companyId: z.string().min(1, 'ID da empresa é obrigatório'),
  maxGuests: z
    .number()
    .min(1, 'Número máximo de hóspedes deve ser maior que 0'),
  bedrooms: z.number().min(1, 'Número de quartos deve ser maior que 0'),
  bathrooms: z.number().min(1, 'Número de banheiros deve ser maior que 0'),
  area: z.number().min(0).optional(),
  dailyRate: z.number().min(0).optional(),
  monthlyRate: z.number().min(0).optional(),
  cleaningFee: z.number().min(0).optional(),
  securityDeposit: z.number().min(0).optional(),
  isActive: z.boolean().optional(),
  street: z.string().min(1, 'Endereço é obrigatório'),
  number: z.string().min(1, 'Número é obrigatório'),
  complement: z.string().optional(),
  neighborhood: z.string().min(1, 'Bairro é obrigatório'),
  city: z.string().min(1, 'Cidade é obrigatória'),
  state: z.string().min(1, 'Estado é obrigatório'),
  country: z.string().min(1, 'País é obrigatório'),
  zipCode: z.string().min(1, 'CEP é obrigatório'),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export const UpdatePropertyDTO = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  propertyType: z.nativeEnum(PropertyType).optional(),
  rentalType: z.nativeEnum(RentalType).optional(),
  maxGuests: z.number().min(1).optional(),
  bedrooms: z.number().min(1).optional(),
  bathrooms: z.number().min(1).optional(),
  area: z.number().positive().optional(),
  dailyRate: z.number().positive().optional(),
  monthlyRate: z.number().positive().optional(),
  cleaningFee: z.number().positive().optional(),
  securityDeposit: z.number().positive().optional(),
  isActive: z.boolean().optional(),
  street: z.string().min(1).optional(),
  number: z.string().min(1).optional(),
  complement: z.string().optional(),
  neighborhood: z.string().min(1).optional(),
  city: z.string().min(1).optional(),
  state: z.string().min(1).optional(),
  country: z.string().min(1).optional(),
  zipCode: z.string().min(1).optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export const PropertyFilterDTO = z.object({
  companyId: z.string().optional(),
  propertyType: z.nativeEnum(PropertyType).optional(),
  rentalType: z.nativeEnum(RentalType).optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  minPrice: z.coerce
    .number()
    .transform(val => (val ? Number(val) : undefined))
    .optional(),
  maxPrice: z.coerce
    .number()
    .transform(val => (val ? Number(val) : undefined))
    .optional(),
  minGuests: z.coerce
    .number()
    .transform(val => (val ? Number(val) : undefined))
    .optional(),
  maxGuests: z.coerce
    .number()
    .transform(val => (val ? Number(val) : undefined))
    .optional(),
  isActive: z
    .boolean()
    .transform(val => {
      if (typeof val === 'boolean') return val;
      return val === 'true' ? true : val === 'false' ? false : undefined;
    })
    .optional(),
});

export const CheckAvailabilityDTO = z.object({
  propertyId: z.string().min(1, 'ID da propriedade é obrigatório'),
  checkInDate: z
    .string()
    .datetime()
    .transform(val => new Date(val)),
  checkOutDate: z
    .string()
    .datetime()
    .transform(val => new Date(val)),
  excludeBookingId: z.string().optional(),
});

export const AddAmenityDTO = z.object({
  propertyId: z.string().min(1, 'ID da propriedade é obrigatório'),
  amenity: z.string().min(1, 'Amenidade é obrigatória'),
});

export const RemoveAmenityDTO = z.object({
  propertyId: z.string().min(1, 'ID da propriedade é obrigatório'),
  amenity: z.string().min(1, 'Amenidade é obrigatória'),
});

export const AddPropertyImageDTO = z.object({
  propertyId: z.string().min(1, 'ID da propriedade é obrigatório'),
  imageUrl: z.string().url('URL da imagem inválida'),
  caption: z.string().optional(),
  order: z.number().default(0),
  isMain: z.boolean().default(false),
});

export const RemovePropertyImageDTO = z.object({
  propertyId: z.string().min(1, 'ID da propriedade é obrigatório'),
  imageId: z.string().min(1, 'ID da imagem é obrigatório'),
});

export type CreatePropertyInput = z.infer<typeof CreatePropertyDTO>;
export type UpdatePropertyInput = z.infer<typeof UpdatePropertyDTO>;
export type PropertyFilterInput = z.infer<typeof PropertyFilterDTO>;
export type CheckAvailabilityInput = z.infer<typeof CheckAvailabilityDTO>;
export type AddAmenityInput = z.infer<typeof AddAmenityDTO>;
export type RemoveAmenityInput = z.infer<typeof RemoveAmenityDTO>;
export type AddPropertyImageInput = z.infer<typeof AddPropertyImageDTO>;
export type RemovePropertyImageInput = z.infer<typeof RemovePropertyImageDTO>;

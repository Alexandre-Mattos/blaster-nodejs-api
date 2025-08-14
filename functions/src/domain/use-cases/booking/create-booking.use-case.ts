import {BookingEntity} from '@/domain/entities/booking/booking.entity';
import {IBookingRepository} from '@/domain/repositories/booking/booking-repository.interface';
import {IPropertyRepository} from '@/domain/repositories/property/property-repository.interface';
import {IPersonRepository} from '@/domain/repositories/person/person-repository.interface';
import {IPropertyAvailabilityRepository} from '@/domain/repositories/property/property-availability.repository.interface';
import {CheckPropertyAvailabilityUseCase} from '../property/check-property-availability.use-case';
import {ValidationError} from '@/infra/base/errors/base.error';
import {CreateBookingInput} from '@/dtos/booking.dto';
import {bookingPrismaRepository} from '@/infra/repositories/booking/prisma-booking-repository';
import {propertyPrismaRepository} from '@/infra/repositories/property/prisma-property-repository';
import {personPrismaRepository} from '@/infra/repositories/person/prisma-person-repository';
import {propertyAvailabilityPrismaRepository} from '@/infra/repositories/property/prisma-property-availability-repository';

export class CreateBookingUseCase {
  constructor(
    private bookingRepository: IBookingRepository,
    private propertyRepository: IPropertyRepository,
    private personRepository: IPersonRepository,
    private propertyAvailabilityRepository: IPropertyAvailabilityRepository,
    private checkAvailabilityUseCase: CheckPropertyAvailabilityUseCase,
  ) {}

  async execute(data: CreateBookingInput): Promise<BookingEntity> {
    // Verificar se a propriedade existe
    const property = await this.propertyRepository.findById(data.propertyId);
    if (!property) {
      throw new ValidationError('Propriedade não encontrada');
    }

    // Verificar se o hóspede existe
    const guest = await this.personRepository.findById(data.guestPersonId);
    if (!guest) {
      throw new ValidationError('Hóspede não encontrado');
    }

    // Verificar se a propriedade está ativa
    if (!property.isActive) {
      throw new ValidationError('Propriedade não está ativa');
    }

    // Verificar se o número de hóspedes é válido
    if (!property.canAcceptGuests(data.guests)) {
      throw new ValidationError(
        `Propriedade suporta no máximo ${property.maxGuests} hóspedes`,
      );
    }

    // Verificar disponibilidade
    const availability = await this.checkAvailabilityUseCase.execute({
      propertyId: data.propertyId,
      startDate: data.checkInDate,
      endDate: data.checkOutDate,
    });

    if (!availability.isAvailable) {
      throw new ValidationError(
        `Propriedade indisponível no período. ${availability.conflictingPeriods.length} conflito(s) encontrado(s)`,
      );
    }

    // Validar datas
    if (data.checkOutDate <= data.checkInDate) {
      throw new ValidationError(
        'Data de saída deve ser posterior à data de entrada',
      );
    }

    // Criar a reserva
    const booking = BookingEntity.create(data);

    const created = await this.bookingRepository.create(booking);
    if (!created) {
      throw new ValidationError('Erro ao criar reserva');
    }

    // Bloquear o período na disponibilidade
    await this.propertyAvailabilityRepository.createBookingAvailability(
      data.propertyId,
      data.checkInDate,
      data.checkOutDate,
      booking.id,
    );

    return booking;
  }
}

export const createBookingUseCase = new CreateBookingUseCase(
  bookingPrismaRepository,
  propertyPrismaRepository,
  personPrismaRepository,
  propertyAvailabilityPrismaRepository,
  // TODO: Add checkPropertyAvailabilityUseCase instance
  {} as CheckPropertyAvailabilityUseCase,
);

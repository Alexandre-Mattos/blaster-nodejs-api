import {AddressEntity} from '@/domain/entities/person/address.entity';
import {Address} from '@prisma/client';

export class AddressPrismaMapper {
  static toDomain(addressPrisma: Address): AddressEntity {
    return new AddressEntity(
      {
        personId: addressPrisma.personId,
        street: addressPrisma.street,
        number: addressPrisma.number,
        complement: addressPrisma.complement || undefined,
        neighborhood: addressPrisma.neighborhood,
        city: addressPrisma.city,
        state: addressPrisma.state,
        country: addressPrisma.country,
        zipCode: addressPrisma.zipCode,
        isMain: addressPrisma.isMain,
      },
      {
        id: addressPrisma.id,
        createdAt: addressPrisma.createdAt,
        updatedAt: addressPrisma.updatedAt,
        deletedAt: addressPrisma.deletedAt || null,
      },
    );
  }

  static toPrisma(addressEntity: AddressEntity): Omit<Address, 'id'> {
    return {
      personId: addressEntity.personId,
      street: addressEntity.street,
      number: addressEntity.number,
      complement: addressEntity.complement || null,
      neighborhood: addressEntity.neighborhood,
      city: addressEntity.city,
      state: addressEntity.state,
      country: addressEntity.country,
      zipCode: addressEntity.zipCode,
      isMain: addressEntity.isMain,
      createdAt: addressEntity.createdAt,
      updatedAt: addressEntity.updatedAt,
      deletedAt: addressEntity.deletedAt || null,
    };
  }
}

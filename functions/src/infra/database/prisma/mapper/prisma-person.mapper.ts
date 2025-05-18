import {PersonEntity} from '@/domain/entities/person/person.entity';
import {Person, User, Company, Address, Contact} from '@prisma/client';
import {UserPrismaMapper} from './prisma-user.mapper';
import {CompanyPrismaMapper} from './prisma-company.mapper';
import {AddressPrismaMapper} from './prisma-address.mapper';
import {ContactPrismaMapper} from './prisma-contact.mapper';

export class PersonPrismaMapper {
  static toDomain(
    personPrisma: Person & {
      user?: User;
      company?: Company;
      addresses?: Address[];
      contacts?: Contact[];
    },
  ): PersonEntity {
    const personEntity = new PersonEntity(
      {
        name: personPrisma.name,
        document: personPrisma.document,
        birthDate: personPrisma.birthDate || undefined,
        gender: personPrisma.gender || undefined,
        nationality: personPrisma.nationality || undefined,
        maritalStatus: personPrisma.maritalStatus || undefined,
        occupation: personPrisma.occupation || undefined,
        companyId: personPrisma.companyId,
      },
      {
        id: personPrisma.id,
        createdAt: personPrisma.createdAt,
        updatedAt: personPrisma.updatedAt,
        deletedAt: personPrisma.deletedAt || null,
      },
    );

    if (personPrisma.user) {
      personEntity.user = UserPrismaMapper.toDomain(personPrisma.user);
    }

    if (personPrisma.company) {
      personEntity.company = CompanyPrismaMapper.toDomain(personPrisma.company);
    }

    if (personPrisma.addresses) {
      personEntity.addresses = personPrisma.addresses.map(address =>
        AddressPrismaMapper.toDomain(address),
      );
    }

    if (personPrisma.contacts) {
      personEntity.contacts = personPrisma.contacts.map(contact =>
        ContactPrismaMapper.toDomain(contact),
      );
    }

    return personEntity;
  }

  static toPrisma(personEntity: PersonEntity): Omit<Person, 'id'> {
    return {
      name: personEntity.name,
      document: personEntity.document,
      birthDate: personEntity.birthDate || null,
      gender: personEntity.gender || null,
      nationality: personEntity.nationality || null,
      maritalStatus: personEntity.maritalStatus || null,
      occupation: personEntity.occupation || null,
      companyId: personEntity.companyId,
      createdAt: personEntity.createdAt,
      updatedAt: personEntity.updatedAt,
      deletedAt: personEntity.deletedAt || null,
    };
  }
}

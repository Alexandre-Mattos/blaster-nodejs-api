import {
  ContactEntity,
  ContactType,
} from '@/domain/entities/person/contact.entity';
import {Contact} from '@prisma/client';

export class ContactPrismaMapper {
  static toDomain(contactPrisma: Contact): ContactEntity {
    return new ContactEntity(
      {
        personId: contactPrisma.personId,
        type: contactPrisma.type as ContactType,
        value: contactPrisma.value,
        isMain: contactPrisma.isMain,
      },
      {
        id: contactPrisma.id,
        createdAt: contactPrisma.createdAt,
        updatedAt: contactPrisma.updatedAt,
        deletedAt: contactPrisma.deletedAt || null,
      },
    );
  }

  static toPrisma(contactEntity: ContactEntity): Omit<Contact, 'id'> {
    return {
      personId: contactEntity.personId,
      type: contactEntity.type,
      value: contactEntity.value,
      isMain: contactEntity.isMain,
      createdAt: contactEntity.createdAt,
      updatedAt: contactEntity.updatedAt,
      deletedAt: contactEntity.deletedAt || null,
    };
  }
}

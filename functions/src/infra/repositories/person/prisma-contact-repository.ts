import {ContactEntity} from '@/domain/entities/person/contact.entity';
import {
  IContactFilter,
  IContactRepository,
} from '@/domain/repositories/person/contact-repository.interface';
import {ContactPrismaMapper} from '@/infra/database/prisma/mapper/prisma-contact.mapper';
import {
  prismaService,
  PrismaService,
} from '@/infra/database/prisma/prisma.service';
import {Prisma} from '@prisma/client';

export class PrismaContactRepository implements IContactRepository {
  constructor(private readonly prismaService: PrismaService) {}

  private buildFilter(filters: IContactFilter): Prisma.ContactWhereInput {
    const prismaFilters: Prisma.ContactWhereInput = {};

    if (filters.id) {
      prismaFilters.id = {
        in: Array.isArray(filters.id) ? filters.id : [filters.id],
      };
    }

    if (filters.personId) {
      prismaFilters.personId = filters.personId;
    }

    if (filters.type) {
      prismaFilters.type = filters.type;
    }

    if (filters.subtype) {
      prismaFilters.subtype = filters.subtype;
    }

    if (filters.isMain !== undefined) {
      prismaFilters.isMain = filters.isMain;
    }

    return prismaFilters;
  }

  async findById(id: string): Promise<ContactEntity | null> {
    const contact = await this.prismaService.contact.findUnique({
      where: {id},
    });

    if (!contact) {
      return null;
    }

    return ContactPrismaMapper.toDomain(contact);
  }

  async findAll(filters?: IContactFilter): Promise<ContactEntity[]> {
    const prismaArgs: Prisma.ContactFindManyArgs = {};

    if (filters) {
      prismaArgs.where = this.buildFilter(filters);
    }

    const contacts = await this.prismaService.contact.findMany({
      where: prismaArgs.where,
    });

    return contacts.map(contact => ContactPrismaMapper.toDomain(contact));
  }

  async create(contact: ContactEntity): Promise<boolean> {
    if (contact.isMain) {
      await this.prismaService.contact.updateMany({
        where: {
          personId: contact.personId,
          type: contact.type,
          isMain: true,
        },
        data: {
          isMain: false,
          updatedAt: new Date(),
        },
      });
    }

    const createdContact = await this.prismaService.contact.create({
      data: {
        id: contact.id,
        ...ContactPrismaMapper.toPrisma(contact),
      },
    });

    return !!createdContact;
  }

  async update(id: string, contact: ContactEntity): Promise<boolean> {
    if (contact.isMain) {
      await this.prismaService.contact.updateMany({
        where: {
          personId: contact.personId,
          type: contact.type,
          isMain: true,
          id: {
            not: id,
          },
        },
        data: {
          isMain: false,
          updatedAt: new Date(),
        },
      });
    }

    const updateProps = ContactPrismaMapper.toPrisma(contact);

    const updatedContact = await this.prismaService.contact.update({
      where: {id},
      data: updateProps,
    });

    return !!updatedContact;
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prismaService.contact.update({
        where: {id},
        data: {
          deletedAt: new Date(),
          updatedAt: new Date(),
        },
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  async restore(id: string): Promise<boolean> {
    try {
      await this.prismaService.contact.update({
        where: {id},
        data: {
          deletedAt: null,
          updatedAt: new Date(),
        },
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  async setAsMain(
    id: string,
    personId: string,
    type: string,
  ): Promise<boolean> {
    try {
      await this.prismaService.contact.updateMany({
        where: {
          personId,
          type,
          isMain: true,
        },
        data: {
          isMain: false,
          updatedAt: new Date(),
        },
      });

      await this.prismaService.contact.update({
        where: {id},
        data: {
          isMain: true,
          updatedAt: new Date(),
        },
      });

      return true;
    } catch (error) {
      return false;
    }
  }

  async unsetMainByType(personId: string, type: string): Promise<boolean> {
    try {
      await this.prismaService.contact.updateMany({
        where: {
          personId,
          type,
          isMain: true,
        },
        data: {
          isMain: false,
          updatedAt: new Date(),
        },
      });

      return true;
    } catch (error) {
      return false;
    }
  }
}

export const contactPrismaRepository = new PrismaContactRepository(
  prismaService,
);

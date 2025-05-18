import {PersonEntity} from '@/domain/entities/person/person.entity';
import {
  IPersonFilter,
  IPersonRepository,
} from '@/domain/repositories/person/person-repository.interface';
import {PersonPrismaMapper} from '@/infra/database/prisma/mapper/prisma-person.mapper';
import {
  prismaService,
  PrismaService,
} from '@/infra/database/prisma/prisma.service';
import {Prisma} from '@prisma/client';

export class PrismaPersonRepository implements IPersonRepository {
  private readonly personRelations: string[];

  constructor(private readonly prismaService: PrismaService) {
    this.personRelations = this.prismaService.getModelRelations('person');
  }

  private buildFilter(filters: IPersonFilter): Prisma.PersonWhereInput {
    const prismaFilters: Prisma.PersonWhereInput = {};

    if (filters.id) {
      prismaFilters.id = {
        in: Array.isArray(filters.id) ? filters.id : [filters.id],
      };
    }

    if (filters.name) {
      prismaFilters.name = {
        contains: filters.name,
        mode: 'insensitive',
      };
    }

    if (filters.document) {
      prismaFilters.document = filters.document;
    }

    if (filters.companyId) {
      prismaFilters.companyId = filters.companyId;
    }

    return prismaFilters;
  }

  private buildIncludes(
    includes?: typeof this.personRelations,
  ): Prisma.PersonFindManyArgs['include'] | undefined {
    return this.prismaService.buildModelIncludes('person', includes);
  }

  async findById(
    id: string,
    includes?: typeof this.personRelations,
  ): Promise<PersonEntity | null> {
    const person = await this.prismaService.person.findUnique({
      where: {id},
      include: this.buildIncludes(includes),
    });

    if (!person) {
      return null;
    }

    return PersonPrismaMapper.toDomain(person);
  }

  async findByDocument(document: string): Promise<PersonEntity | null> {
    const person = await this.prismaService.person.findUnique({
      where: {document},
    });

    if (!person) {
      return null;
    }

    return PersonPrismaMapper.toDomain(person);
  }

  async findAll(
    filters?: IPersonFilter,
    includes?: typeof this.personRelations,
  ): Promise<PersonEntity[]> {
    const prismaArgs: Prisma.PersonFindManyArgs = {};

    if (filters) {
      prismaArgs.where = this.buildFilter(filters);

      if (includes) {
        prismaArgs.include = this.buildIncludes(includes);
      }
    }

    const persons = await this.prismaService.person.findMany({
      where: prismaArgs.where,
      include: prismaArgs.include,
    });

    return persons.map(person => PersonPrismaMapper.toDomain(person));
  }

  async create(person: PersonEntity): Promise<boolean> {
    const createdPerson = await this.prismaService.person.create({
      data: {
        id: person.id,
        ...PersonPrismaMapper.toPrisma(person),
      },
    });

    return !!createdPerson;
  }

  async update(id: string, person: PersonEntity): Promise<boolean> {
    const updateProps = PersonPrismaMapper.toPrisma(person);

    const updatedPerson = await this.prismaService.person.update({
      where: {id},
      data: updateProps,
    });

    return !!updatedPerson;
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prismaService.person.update({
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
      await this.prismaService.person.update({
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

  async addAddress(personId: string, addressId: string): Promise<boolean> {
    try {
      // Verificar se o endereço existe e pertence à pessoa
      const address = await this.prismaService.address.findFirst({
        where: {
          id: addressId,
          personId,
        },
      });

      return !!address;
    } catch (error) {
      return false;
    }
  }

  async addContact(personId: string, contactId: string): Promise<boolean> {
    try {
      // Verificar se o contato existe e pertence à pessoa
      const contact = await this.prismaService.contact.findFirst({
        where: {
          id: contactId,
          personId,
        },
      });

      return !!contact;
    } catch (error) {
      return false;
    }
  }
}

export const personPrismaRepository = new PrismaPersonRepository(prismaService);

import {AddressEntity} from '@/domain/entities/person/address.entity';
import {
  IAddressFilter,
  IAddressRepository,
} from '@/domain/repositories/person/address-repository.interface';
import {AddressPrismaMapper} from '@/infra/database/prisma/mapper/prisma-address.mapper';
import {
  prismaService,
  PrismaService,
} from '@/infra/database/prisma/prisma.service';
import {Prisma} from '@prisma/client';

export class PrismaAddressRepository implements IAddressRepository {
  constructor(private readonly prismaService: PrismaService) {}

  private buildFilter(filters: IAddressFilter): Prisma.AddressWhereInput {
    const prismaFilters: Prisma.AddressWhereInput = {};

    if (filters.id) {
      prismaFilters.id = {
        in: Array.isArray(filters.id) ? filters.id : [filters.id],
      };
    }

    if (filters.personId) {
      prismaFilters.personId = filters.personId;
    }

    if (filters.isMain !== undefined) {
      prismaFilters.isMain = filters.isMain;
    }

    return prismaFilters;
  }

  async findById(id: string): Promise<AddressEntity | null> {
    const address = await this.prismaService.address.findUnique({
      where: {id},
    });

    if (!address) {
      return null;
    }

    return AddressPrismaMapper.toDomain(address);
  }

  async findAll(filters?: IAddressFilter): Promise<AddressEntity[]> {
    const prismaArgs: Prisma.AddressFindManyArgs = {};

    if (filters) {
      prismaArgs.where = this.buildFilter(filters);
    }

    const addresses = await this.prismaService.address.findMany({
      where: prismaArgs.where,
    });

    return addresses.map(address => AddressPrismaMapper.toDomain(address));
  }

  async create(address: AddressEntity): Promise<boolean> {
    if (address.isMain) {
      await this.prismaService.address.updateMany({
        where: {
          personId: address.personId,
          isMain: true,
        },
        data: {
          isMain: false,
          updatedAt: new Date(),
        },
      });
    }

    const createdAddress = await this.prismaService.address.create({
      data: {
        id: address.id,
        ...AddressPrismaMapper.toPrisma(address),
      },
    });

    return !!createdAddress;
  }

  async update(id: string, address: AddressEntity): Promise<boolean> {
    if (address.isMain) {
      await this.prismaService.address.updateMany({
        where: {
          personId: address.personId,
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

    const updateProps = AddressPrismaMapper.toPrisma(address);

    const updatedAddress = await this.prismaService.address.update({
      where: {id},
      data: updateProps,
    });

    return !!updatedAddress;
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prismaService.address.update({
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
      await this.prismaService.address.update({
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

  async setAsMain(id: string, personId: string): Promise<boolean> {
    try {
      await this.prismaService.address.updateMany({
        where: {
          personId,
          isMain: true,
        },
        data: {
          isMain: false,
          updatedAt: new Date(),
        },
      });

      await this.prismaService.address.update({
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

  async unsetMainByPerson(personId: string): Promise<boolean> {
    try {
      await this.prismaService.address.updateMany({
        where: {
          personId,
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

export const addressPrismaRepository = new PrismaAddressRepository(
  prismaService,
);

import {UserEntity} from '@/domain/entities/user/user.entity';
import {
  IUserFilter,
  IUserRepository,
} from '@/domain/repositories/user/user-repository.interface';
import {UserPrismaMapper} from '@/infra/database/prisma/mapper/prisma-user.mapper';
import {
  prismaService,
  PrismaService,
} from '@/infra/database/prisma/prisma.service';
import {Prisma} from '@prisma/client';

export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prismaService: PrismaService) {}

  private buildFilter(filters: IUserFilter): Prisma.UserWhereInput {
    const prismaFilters: Prisma.UserWhereInput = {};

    if (filters.id) {
      prismaFilters.id = {
        in: Array.isArray(filters.id) ? filters.id : [filters.id],
      };
    }

    if (filters.email) {
      prismaFilters.email = {
        in: Array.isArray(filters.email) ? filters.email : [filters.email],
      };
    }

    return prismaFilters;
  }
  async findById(id: string): Promise<UserEntity | null> {
    const user = await this.prismaService.user.findUnique({
      where: {id},
    });

    if (!user) {
      return null;
    }

    return UserPrismaMapper.toDomain(user);
  }

  async findAll(filters?: IUserFilter): Promise<UserEntity[]> {
    const prismaArgs: Prisma.UserFindManyArgs = {};

    if (filters) {
      prismaArgs.where = this.buildFilter(filters);
    }

    const users = await this.prismaService.user.findMany({
      where: prismaArgs.where,
    });

    return users.map(user => UserPrismaMapper.toDomain(user));
  }

  async create(user: UserEntity): Promise<boolean> {
    const createdUser = await this.prismaService.user.create({
      data: user,
    });

    return !!createdUser;
  }

  async update(id: string, user: UserEntity): Promise<boolean> {
    const updateProps = UserPrismaMapper.toPrisma(user);

    const updatedUser = await this.prismaService.user.update({
      where: {id},
      data: updateProps,
    });

    return !!updatedUser;
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prismaService.user.update({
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
      await this.prismaService.user.update({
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
}

export const userPrismaRepository = new PrismaUserRepository(prismaService);

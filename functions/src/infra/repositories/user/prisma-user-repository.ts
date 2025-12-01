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
import {randomUUID} from 'node:crypto';

export class PrismaUserRepository implements IUserRepository {
  private userRelations: string[];

  constructor(private readonly prismaService: PrismaService) {
    this.userRelations = this.prismaService.getModelRelations('user');
  }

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

    if (filters.roleId) {
      prismaFilters.roleId = filters.roleId;
    }

    if (filters.companyId) {
      prismaFilters.companyId = filters.companyId;
    }

    return prismaFilters;
  }

  private buildIncludes(
    includes?: typeof this.userRelations,
  ): Prisma.UserFindManyArgs['include'] | undefined {
    return this.prismaService.buildModelIncludes('user', includes);
  }

  async findById(id: string, includes?: string[]): Promise<UserEntity | null> {
    const user = await this.prismaService.user.findUnique({
      where: {id},
      include: this.buildIncludes(includes),
    });

    if (!user) {
      return null;
    }

    return UserPrismaMapper.toDomain(user);
  }

  async findByEmail(
    email: string,
    includes?: string[],
  ): Promise<UserEntity | null> {
    const user = await this.prismaService.user.findFirst({
      where: {email},
      include: this.buildIncludes(includes),
    });

    if (!user) {
      return null;
    }

    return UserPrismaMapper.toDomain(user);
  }

  async findAll(
    filters?: IUserFilter,
    includes?: string[],
  ): Promise<UserEntity[]> {
    const prismaArgs: Prisma.UserFindManyArgs = {};

    if (filters) {
      prismaArgs.where = this.buildFilter(filters);

      if (includes) {
        prismaArgs.include = this.buildIncludes(includes);
      }
    }

    const users = await this.prismaService.user.findMany({
      where: prismaArgs.where,
      include: prismaArgs.include,
    });

    return users.map(user => UserPrismaMapper.toDomain(user));
  }

  async create(user: UserEntity): Promise<boolean> {
    const createdUser = await this.prismaService.user.create({
      data: {
        id: user.id,
        ...UserPrismaMapper.toPrisma(user),
      },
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

  async addCompany(userId: string, companyId: string): Promise<boolean> {
    try {
      await this.prismaService.userCompany.create({
        data: {
          id: randomUUID(),
          userId,
          companyId,
        },
      });
      return true;
    } catch (error) {
      console.error('Erro ao adicionar empresa ao usuário:', error);
      return false;
    }
  }

  async removeCompany(userId: string, companyId: string): Promise<boolean> {
    try {
      await this.prismaService.userCompany.deleteMany({
        where: {
          userId,
          companyId,
        },
      });
      return true;
    } catch (error) {
      console.error('Erro ao remover empresa do usuário:', error);
      return false;
    }
  }

  async addSubsidiary(userId: string, subsidiaryId: string): Promise<boolean> {
    try {
      await this.prismaService.userSubsidiary.create({
        data: {
          id: randomUUID(),
          userId,
          subsidiaryId,
        },
      });
      return true;
    } catch (error) {
      console.error('Erro ao adicionar subsidiária ao usuário:', error);
      return false;
    }
  }

  async removeSubsidiary(
    userId: string,
    subsidiaryId: string,
  ): Promise<boolean> {
    try {
      await this.prismaService.userSubsidiary.deleteMany({
        where: {
          userId,
          subsidiaryId,
        },
      });
      return true;
    } catch (error) {
      console.error('Erro ao remover subsidiária do usuário:', error);
      return false;
    }
  }

  async updateLastAccess(userId: string, lastAccessAt: Date): Promise<boolean> {
    await this.prismaService.user.update({
      where: {
        id: userId,
        deletedAt: null,
      },
      data: {
        lastAccessAt,
        updatedAt: new Date(),
      },
    });
    return true;
  }
}

export const userPrismaRepository = new PrismaUserRepository(prismaService);

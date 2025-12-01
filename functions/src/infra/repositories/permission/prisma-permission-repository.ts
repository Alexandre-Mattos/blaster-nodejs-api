import {PermissionEntity} from '@/domain/entities/permission/permission.entity';
import {
  IPermissionFilter,
  IPermissionRepository,
} from '@/domain/repositories/permission/permission-repository.interface';
import {PermissionPrismaMapper} from '@/infra/database/prisma/mapper/prisma-permission.mapper';
import {
  prismaService,
  PrismaService,
} from '@/infra/database/prisma/prisma.service';
import {Prisma} from '@prisma/client';

export class PrismaPermissionRepository implements IPermissionRepository {
  private readonly permissionRelations: string[];

  constructor(private readonly prismaService: PrismaService) {
    this.permissionRelations =
      this.prismaService.getModelRelations('permission');
  }

  private buildFilter(filters: IPermissionFilter): Prisma.PermissionWhereInput {
    const prismaFilters: Prisma.PermissionWhereInput = {};

    if (filters.id) {
      prismaFilters.id = {
        in: Array.isArray(filters.id) ? filters.id : [filters.id],
      };
    }

    if (filters.name) {
      prismaFilters.name =
        typeof filters.name === 'string'
          ? {
              contains: filters.name,
              mode: 'insensitive',
            }
          : {
              in: Array.isArray(filters.name) ? filters.name : [filters.name],
            };
    }

    if (filters.module) {
      prismaFilters.module = {
        name: {
          contains: filters.module,
          mode: 'insensitive',
        },
      };
    }

    if (filters.action) {
      prismaFilters.action = {
        contains: filters.action,
        mode: 'insensitive',
      };
    }

    return prismaFilters;
  }

  private buildIncludes(
    includes?: typeof this.permissionRelations,
  ): Prisma.PermissionFindManyArgs['include'] | undefined {
    return this.prismaService.buildModelIncludes('permission', includes);
  }

  async findById(
    id: string,
    includes?: typeof this.permissionRelations,
  ): Promise<PermissionEntity | null> {
    const permission = await this.prismaService.permission.findUnique({
      where: {id},
      include: {
        module: true, // Sempre incluir o módulo
        ...this.buildIncludes(includes),
      },
    });

    if (!permission) {
      return null;
    }

    return PermissionPrismaMapper.toDomain(permission);
  }

  async findAll(
    filters?: IPermissionFilter,
    includes?: typeof this.permissionRelations,
  ): Promise<PermissionEntity[]> {
    const prismaArgs: Prisma.PermissionFindManyArgs = {};

    if (filters) {
      prismaArgs.where = this.buildFilter(filters);

      if (includes) {
        prismaArgs.include = this.buildIncludes(includes);
      }
    }

    const permissions = await this.prismaService.permission.findMany({
      where: prismaArgs.where,
      include: {
        module: true, // Sempre incluir o módulo
        ...prismaArgs.include,
      },
    });

    return permissions.map(permission =>
      PermissionPrismaMapper.toDomain(permission),
    );
  }

  async create(permission: PermissionEntity): Promise<boolean> {
    const createdPermission = await this.prismaService.permission.create({
      data: {
        id: permission.id,
        name: permission.name,
        description: permission.description,
        moduleId: permission.moduleId, // Usa moduleId diretamente
        action: permission.action,
        createdAt: permission.createdAt,
        updatedAt: permission.updatedAt,
      },
    });

    return !!createdPermission;
  }

  async update(id: string, permission: PermissionEntity): Promise<boolean> {
    const updateProps = PermissionPrismaMapper.toPrisma(permission);

    const updatedPermission = await this.prismaService.permission.update({
      where: {id},
      data: updateProps,
    });

    return !!updatedPermission;
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prismaService.permission.update({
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
      await this.prismaService.permission.update({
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

export const permissionPrismaRepository = new PrismaPermissionRepository(
  prismaService,
);

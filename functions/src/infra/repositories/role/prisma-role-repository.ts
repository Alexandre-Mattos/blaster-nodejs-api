import {RoleEntity} from '@/domain/entities/role/role.entity';
import {
  IRoleFilter,
  IRoleRepository,
} from '@/domain/repositories/role/role-repository.interface';
import {RolePrismaMapper} from '@/infra/database/prisma/mapper/prisma-role.mapper';
import {
  prismaService,
  PrismaService,
} from '@/infra/database/prisma/prisma.service';
import {Prisma} from '@prisma/client';

export class PrismaRoleRepository implements IRoleRepository {
  private readonly roleRelations: string[];

  constructor(private readonly prismaService: PrismaService) {
    this.roleRelations = this.prismaService.getModelRelations('role');
  }

  private buildFilter(filters: IRoleFilter): Prisma.RoleWhereInput {
    const prismaFilters: Prisma.RoleWhereInput = {};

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

    return prismaFilters;
  }

  private buildIncludes(
    includes?: typeof this.roleRelations,
  ): Prisma.RoleFindManyArgs['include'] | undefined {
    return this.prismaService.buildModelIncludes('role', includes);
  }

  async findById(
    id: string,
    includes?: typeof this.roleRelations,
  ): Promise<RoleEntity | null> {
    const role = await this.prismaService.role.findUnique({
      where: {id},
      include: this.buildIncludes(includes),
    });

    if (!role) {
      return null;
    }

    return RolePrismaMapper.toDomain(role);
  }

  async findAll(
    filters?: IRoleFilter,
    includes?: typeof this.roleRelations,
  ): Promise<RoleEntity[]> {
    const prismaArgs: Prisma.RoleFindManyArgs = {};

    if (filters) {
      prismaArgs.where = this.buildFilter(filters);

      if (includes) {
        prismaArgs.include = this.buildIncludes(includes);
      }
    }

    const roles = await this.prismaService.role.findMany({
      where: prismaArgs.where,
      include: prismaArgs.include,
    });

    return roles.map(role => RolePrismaMapper.toDomain(role));
  }

  async create(role: RoleEntity): Promise<boolean> {
    const createdRole = await this.prismaService.role.create({
      data: {
        id: role.id,
        name: role.name,
        description: role.description,
        createdAt: role.createdAt,
        updatedAt: role.updatedAt,
      },
    });

    return !!createdRole;
  }

  async update(id: string, role: RoleEntity): Promise<boolean> {
    const updateProps = RolePrismaMapper.toPrisma(role);

    const updatedRole = await this.prismaService.role.update({
      where: {id},
      data: updateProps,
    });

    return !!updatedRole;
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prismaService.role.update({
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
      await this.prismaService.role.update({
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

  async addPermission(roleId: string, permissionId: string): Promise<boolean> {
    try {
      const role = await this.prismaService.role.findUnique({
        where: {id: roleId},
      });

      if (!role) {
        return false;
      }

      // Check if the relationship already exists
      const existing = await this.prismaService.rolePermission.findUnique({
        where: {
          roleId_permissionId: {
            roleId,
            permissionId,
          },
        },
      });

      if (existing) {
        return true; // Already exists, no error
      }

      // Create the junction table record
      await this.prismaService.rolePermission.create({
        data: {
          id: `${roleId}-${permissionId}`,
          roleId,
          permissionId,
        },
      });

      // Update role's updatedAt timestamp
      await this.prismaService.role.update({
        where: {id: roleId},
        data: {
          updatedAt: new Date(),
        },
      });

      return true;
    } catch (error) {
      return false;
    }
  }

  async removePermission(
    roleId: string,
    permissionId: string,
  ): Promise<boolean> {
    try {
      const role = await this.prismaService.role.findUnique({
        where: {id: roleId},
      });

      if (!role) {
        return false;
      }

      // Delete the junction table record
      await this.prismaService.rolePermission.deleteMany({
        where: {
          roleId,
          permissionId,
        },
      });

      // Update role's updatedAt timestamp
      await this.prismaService.role.update({
        where: {id: roleId},
        data: {
          updatedAt: new Date(),
        },
      });

      return true;
    } catch (error) {
      return false;
    }
  }
}

export const rolePrismaRepository = new PrismaRoleRepository(prismaService);

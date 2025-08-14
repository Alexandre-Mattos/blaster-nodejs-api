import {PropertyEntity} from '@/domain/entities/property/property.entity';
import {
  IPropertyFilter,
  IPropertyRepository,
} from '@/domain/repositories/property/property-repository.interface';
import {PropertyPrismaMapper} from '@/infra/database/prisma/mapper/prisma-property.mapper';
import {
  prismaService,
  PrismaService,
} from '@/infra/database/prisma/prisma.service';
import {Prisma} from '@prisma/client';

export class PrismaPropertyRepository implements IPropertyRepository {
  private readonly propertyRelations: string[];

  constructor(private readonly prismaService: PrismaService) {
    this.propertyRelations = this.prismaService.getModelRelations('property');
  }

  private buildFilter(filters: IPropertyFilter): Prisma.PropertyWhereInput {
    const prismaFilters: Prisma.PropertyWhereInput = {};

    if (filters.id) {
      prismaFilters.id = {
        in: Array.isArray(filters.id) ? filters.id : [filters.id],
      };
    }

    if (filters.companyId) {
      prismaFilters.companyId = filters.companyId;
    }

    if (filters.name) {
      prismaFilters.name = {
        contains: filters.name,
        mode: 'insensitive',
      };
    }

    if (filters.propertyType) {
      prismaFilters.propertyType = filters.propertyType;
    }

    if (filters.rentalType) {
      prismaFilters.rentalType = filters.rentalType;
    }

    if (filters.isActive !== undefined) {
      prismaFilters.isActive = filters.isActive;
    }

    if (filters.city) {
      prismaFilters.city = {
        contains: filters.city,
        mode: 'insensitive',
      };
    }

    if (filters.state) {
      prismaFilters.state = {
        contains: filters.state,
        mode: 'insensitive',
      };
    }

    prismaFilters.deletedAt = null;

    return prismaFilters;
  }

  private buildIncludes(
    includes?: typeof this.propertyRelations,
  ): Prisma.PropertyFindManyArgs['include'] | undefined {
    return this.prismaService.buildModelIncludes('property', includes);
  }

  async findById(
    id: string,
    includes?: typeof this.propertyRelations,
  ): Promise<PropertyEntity | null> {
    const property = await this.prismaService.property.findUnique({
      where: {id},
      include: this.buildIncludes(includes),
    });

    if (!property) return null;

    return PropertyPrismaMapper.toDomain(property);
  }

  async findAll(
    filters?: IPropertyFilter,
    includes?: string[],
  ): Promise<PropertyEntity[]> {
    const prismaArgs: Prisma.PropertyFindManyArgs = {};

    if (filters) {
      prismaArgs.where = this.buildFilter(filters);

      if (includes) {
        prismaArgs.include = this.buildIncludes(includes);
      }
    } else {
      // Aplicar filtro de soft delete mesmo sem filtros
      prismaArgs.where = {deletedAt: null};
    }

    const properties = await this.prismaService.property.findMany({
      where: prismaArgs.where,
      include: prismaArgs.include,
    });

    return properties.map(property => PropertyPrismaMapper.toDomain(property));
  }

  async create(property: PropertyEntity): Promise<boolean> {
    const createdProperty = await this.prismaService.property.create({
      data: {
        id: property.id,
        ...PropertyPrismaMapper.toPrisma(property),
      },
    });

    return !!createdProperty;
  }

  async update(id: string, property: PropertyEntity): Promise<boolean> {
    const updateProps = PropertyPrismaMapper.toPrisma(property);

    const updatedProperty = await this.prismaService.property.update({
      where: {id},
      data: updateProps,
    });

    return !!updatedProperty;
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prismaService.property.update({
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
      await this.prismaService.property.update({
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

export const propertyPrismaRepository = new PrismaPropertyRepository(
  prismaService,
);

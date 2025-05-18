import {CompanyEntity} from '@/domain/entities/company/company.entity';
import {
  ICompanyFilter,
  ICompanyRepository,
} from '@/domain/repositories/company/company-repository.interface';
import {CompanyPrismaMapper} from '@/infra/database/prisma/mapper/prisma-company.mapper';
import {
  prismaService,
  PrismaService,
} from '@/infra/database/prisma/prisma.service';
import {Prisma} from '@prisma/client';

export class PrismaCompanyRepository implements ICompanyRepository {
  private readonly companyRelations: string[];

  constructor(private readonly prismaService: PrismaService) {
    this.companyRelations = this.prismaService.getModelRelations('company');
  }

  private buildFilter(filters: ICompanyFilter): Prisma.CompanyWhereInput {
    const prismaFilters: Prisma.CompanyWhereInput = {};

    if (filters.id) {
      prismaFilters.id = {
        in: Array.isArray(filters.id) ? filters.id : [filters.id],
      };
    }

    if (filters.corporateName) {
      prismaFilters.corporateName = {
        contains: filters.corporateName,
        mode: 'insensitive',
      };
    }

    if (filters.fantasyName) {
      prismaFilters.fantasyName = {
        contains: filters.fantasyName,
        mode: 'insensitive',
      };
    }

    if (filters.document) {
      prismaFilters.document = filters.document;
    }

    if (filters.isActive !== undefined) {
      prismaFilters.isActive = filters.isActive;
    }

    if (filters.isMainCompany !== undefined) {
      prismaFilters.isMainCompany = filters.isMainCompany;
    }

    if (filters.parentId) {
      prismaFilters.parentId = filters.parentId;
    }

    return prismaFilters;
  }
  private buildIncludes(
    includes?: typeof this.companyRelations,
  ): Prisma.CompanyFindManyArgs['include'] | undefined {
    return this.prismaService.buildModelIncludes('company', includes);
  }

  async findById(
    id: string,
    includes?: typeof this.companyRelations,
  ): Promise<CompanyEntity | null> {
    const company = await this.prismaService.company.findUnique({
      where: {id},
      include: this.buildIncludes(includes),
    });

    if (!company) {
      return null;
    }

    return CompanyPrismaMapper.toDomain(company);
  }

  async findByDocument(document: string): Promise<CompanyEntity | null> {
    const company = await this.prismaService.company.findUnique({
      where: {document},
    });

    if (!company) {
      return null;
    }

    return CompanyPrismaMapper.toDomain(company);
  }

  async findAll(
    filters?: ICompanyFilter,
    includes?: typeof this.companyRelations,
  ): Promise<CompanyEntity[]> {
    const prismaArgs: Prisma.CompanyFindManyArgs = {};

    if (filters) {
      prismaArgs.where = this.buildFilter(filters);

      if (includes) {
        prismaArgs.include = this.buildIncludes(includes);
      }
    }

    const companies = await this.prismaService.company.findMany({
      where: prismaArgs.where,
      include: prismaArgs.include,
    });

    return companies.map(company => CompanyPrismaMapper.toDomain(company));
  }

  async create(company: CompanyEntity): Promise<boolean> {
    const createdCompany = await this.prismaService.company.create({
      data: {
        id: company.id,
        corporateName: company.corporateName,
        fantasyName: company.fantasyName,
        document: company.document,
        isActive: company.isActive,
        isMainCompany: company.isMainCompany,
        parentId: company.parentId,
        createdAt: company.createdAt,
        updatedAt: company.updatedAt,
      },
    });

    return !!createdCompany;
  }

  async update(id: string, company: CompanyEntity): Promise<boolean> {
    const updateProps = CompanyPrismaMapper.toPrisma(company);

    const updatedCompany = await this.prismaService.company.update({
      where: {id},
      data: updateProps,
    });

    return !!updatedCompany;
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.prismaService.company.update({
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
      await this.prismaService.company.update({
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

  async findSubsidiaries(
    companyId: string,
    includes?: typeof this.companyRelations,
  ): Promise<CompanyEntity[]> {
    const subsidiaries = await this.prismaService.company.findMany({
      where: {
        parentId: companyId,
        deletedAt: null,
      },
      include: this.buildIncludes(includes),
    });

    return subsidiaries.map(subsidiary =>
      CompanyPrismaMapper.toDomain(subsidiary),
    );
  }

  async addSubsidiary(
    parentId: string,
    subsidiaryId: string,
  ): Promise<boolean> {
    try {
      await this.prismaService.company.update({
        where: {id: subsidiaryId},
        data: {
          parentId,
          updatedAt: new Date(),
        },
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  async removeSubsidiary(
    parentId: string,
    subsidiaryId: string,
  ): Promise<boolean> {
    try {
      // Verificar se a subsidiária pertence à empresa pai
      const subsidiary = await this.prismaService.company.findFirst({
        where: {
          id: subsidiaryId,
          parentId,
        },
      });

      if (!subsidiary) {
        return false;
      }

      await this.prismaService.company.update({
        where: {id: subsidiaryId},
        data: {
          parentId: null,
          updatedAt: new Date(),
        },
      });
      return true;
    } catch (error) {
      return false;
    }
  }
}

export const companyPrismaRepository = new PrismaCompanyRepository(
  prismaService,
);

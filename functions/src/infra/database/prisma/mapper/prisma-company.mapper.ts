import {CompanyEntity} from '@/domain/entities/company/company.entity';
import {Company, User} from '@prisma/client';
import {UserPrismaMapper} from './prisma-user.mapper';

export class CompanyPrismaMapper {
  static toDomain(
    companyPrisma: Company & {
      users?: User[];
      userCompany?: {
        userId: string;
        companyId: string;
      }[];
      subsidiaries?: Company[];
      parent?: Company;
      userSubsidiary?: {
        userId: string;
        subsidiaryId: string;
      }[];
    },
  ): CompanyEntity {
    const companyEntity = new CompanyEntity(
      {
        corporateName: companyPrisma.corporateName,
        fantasyName: companyPrisma.fantasyName,
        document: companyPrisma.document,
        isActive: companyPrisma.isActive,
        isMainCompany: companyPrisma.isMainCompany,
        parentId: companyPrisma.parentId ?? undefined,
      },
      {
        id: companyPrisma.id,
        createdAt: companyPrisma.createdAt,
        updatedAt: companyPrisma.updatedAt,
        deletedAt: companyPrisma.deletedAt,
      },
    );

    if (companyPrisma.users) {
      companyEntity.users = companyPrisma.users.map(user =>
        UserPrismaMapper.toDomain(user),
      );
    }

    if (companyPrisma.userCompany) {
      companyEntity.userCompany = companyPrisma.userCompany.map(
        userCompany => ({
          userId: userCompany.userId,
          companyId: userCompany.companyId,
        }),
      );
    }

    if (companyPrisma.subsidiaries) {
      companyEntity.subsidiaries = companyPrisma.subsidiaries.map(subsidiary =>
        CompanyPrismaMapper.toDomain(subsidiary),
      );
    }

    if (companyPrisma.parent) {
      companyEntity.parent = CompanyPrismaMapper.toDomain(companyPrisma.parent);
    }

    if (companyPrisma.userSubsidiary) {
      companyEntity.userSubsidiary = companyPrisma.userSubsidiary.map(
        userSubsidiary => ({
          userId: userSubsidiary.userId,
          subsidiaryId: userSubsidiary.subsidiaryId,
        }),
      );
    }

    return companyEntity;
  }

  static toPrisma(companyEntity: CompanyEntity): Omit<Company, 'id'> {
    return {
      corporateName: companyEntity.corporateName,
      fantasyName: companyEntity.fantasyName,
      document: companyEntity.document,
      isActive: companyEntity.isActive,
      isMainCompany: companyEntity.isMainCompany,
      parentId: companyEntity.parentId ?? null,
      createdAt: companyEntity.createdAt,
      updatedAt: companyEntity.updatedAt,
      deletedAt: companyEntity.deletedAt,
    };
  }
}

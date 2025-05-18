import {UserEntity} from '@/domain/entities/user/user.entity';
import {User, Company, UserCompany, Role, UserSubsidiary} from '@prisma/client';
import {CompanyPrismaMapper} from './prisma-company.mapper';
import {RolePrismaMapper} from './prisma-role.mapper';

export class UserPrismaMapper {
  static toDomain(
    userPrisma: User & {
      company?: Company;
      userCompany?: UserCompany[];
      role?: Role;
      userSubsidiary?: UserSubsidiary[];
    },
  ): UserEntity {
    const userEntity = new UserEntity(
      {
        companyId: userPrisma.companyId,
        email: userPrisma.email,
        roleId: userPrisma.roleId,
      },
      {
        id: userPrisma.id,
        createdAt: userPrisma.createdAt,
        updatedAt: userPrisma.updatedAt,
        deletedAt: userPrisma.deletedAt,
      },
    );

    if (userPrisma.company) {
      userEntity.company = CompanyPrismaMapper.toDomain(userPrisma.company);
    }

    if (userPrisma.userCompany) {
      userEntity.userCompany = userPrisma.userCompany.map(userCompany => ({
        companyId: userCompany.companyId,
        userId: userCompany.userId,
      }));
    }

    if (userPrisma.role) {
      userEntity.role = RolePrismaMapper.toDomain(userPrisma.role);
    }

    if (userPrisma.userSubsidiary) {
      userEntity.userSubsidiary = userPrisma.userSubsidiary.map(
        userSubsidiary => ({
          subsidiaryId: userSubsidiary.subsidiaryId,
          userId: userSubsidiary.userId,
        }),
      );
    }

    return userEntity;
  }

  static toPrisma(userEntity: UserEntity): Omit<User, 'id'> {
    return {
      companyId: userEntity.companyId,
      email: userEntity.email,
      roleId: userEntity.roleId,
      createdAt: userEntity.createdAt,
      updatedAt: userEntity.updatedAt,
      deletedAt: userEntity.deletedAt,
    };
  }
}

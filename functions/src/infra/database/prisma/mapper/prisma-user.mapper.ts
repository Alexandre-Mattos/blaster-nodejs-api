import {UserEntity} from '@/domain/entities/user/user.entity';
import {
  User,
  Company,
  UserCompany,
  Role,
  UserSubsidiary,
  Person,
} from '@prisma/client';
import {CompanyPrismaMapper} from './prisma-company.mapper';
import {RolePrismaMapper} from './prisma-role.mapper';
import {PersonPrismaMapper} from './prisma-person.mapper';

export class UserPrismaMapper {
  static toDomain(
    userPrisma: User & {
      company?: Company;
      userCompany?: UserCompany[];
      role?: Role;
      userSubsidiary?: UserSubsidiary[];
      person?: Person;
    },
  ): UserEntity {
    const userEntity = new UserEntity(
      {
        companyId: userPrisma.companyId,
        email: userPrisma.email,
        roleId: userPrisma.roleId,
        personId: userPrisma.personId,
        lastAccessAt: userPrisma.lastAccessAt ?? undefined,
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

    if (userPrisma.person) {
      userEntity.person = PersonPrismaMapper.toDomain(userPrisma.person);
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
      personId: userEntity.personId,
      roleId: userEntity.roleId,
      email: userEntity.email,
      lastAccessAt: userEntity.lastAccessAt ?? null,
      createdAt: userEntity.createdAt,
      updatedAt: userEntity.updatedAt,
      deletedAt: userEntity.deletedAt,
    };
  }
}

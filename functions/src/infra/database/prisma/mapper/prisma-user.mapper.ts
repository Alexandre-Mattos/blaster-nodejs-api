import {UserEntity} from '@/domain/entities/user/user.entity';
import {User} from '@prisma/client';

export class UserPrismaMapper {
  static toDomain(userPrisma: User): UserEntity {
    const userEntity = new UserEntity({
      email: userPrisma.email,
      id: userPrisma.id,
      createdAt: userPrisma.createdAt,
      updatedAt: userPrisma.updatedAt,
      deletedAt: userPrisma.deletedAt,
    });

    return userEntity;
  }

  static toPrisma(userEntity: UserEntity): User {
    return {
      email: userEntity.email,
      id: userEntity.id,
      createdAt: userEntity.createdAt,
      updatedAt: userEntity.updatedAt,
      deletedAt: userEntity.deletedAt,
    };
  }
}

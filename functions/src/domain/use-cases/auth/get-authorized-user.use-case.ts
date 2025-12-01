import {UserEntity} from '@/domain/entities/user/user.entity';
import {IUserRepository} from '@/domain/repositories/user/user-repository.interface';
import {userPrismaRepository} from '@/infra/repositories/user/prisma-user-repository';

export interface IGetAuthorizedUserRequest {
  email: string;
}

export class GetAuthorizedUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(request: IGetAuthorizedUserRequest): Promise<UserEntity> {
    const user = await this.userRepository.findByEmail(request.email, [
      'company',
      'role',
      'person',
    ]);

    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    return user;
  }
}

export const getAuthorizedUserUseCase = new GetAuthorizedUserUseCase(
  userPrismaRepository,
);

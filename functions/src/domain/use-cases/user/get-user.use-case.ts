import {UserEntity} from '@/domain/entities/user/user.entity';
import {
  IUserFilter,
  IUserRepository,
} from '@/domain/repositories/user/user-repository.interface';
import {userPrismaRepository} from '@/infra/repositories/user/prisma-user-repository';

export interface GetUserRequest {
  id?: string;
  email?: string;
}

export class GetUserUseCase {
  private $userRepository: IUserRepository;

  constructor(userRepository: IUserRepository) {
    this.$userRepository = userRepository;
  }

  async execute(request: GetUserRequest): Promise<UserEntity | null> {
    if (request.id) {
      return this.$userRepository.findById(request.id);
    }

    if (request.email) {
      const users = await this.$userRepository.findAll({email: request.email});

      return users.length > 0 ? users[0] : null;
    }

    return null;
  }
}

export const getUserUseCase = new GetUserUseCase(userPrismaRepository);

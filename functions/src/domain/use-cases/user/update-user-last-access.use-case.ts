import {IUserRepository} from '@/domain/repositories/user/user-repository.interface';
import {userPrismaRepository} from '@/infra/repositories/user/prisma-user-repository';

export class UpdateUserLastAccessUseCase {
  private $userRepository: IUserRepository;

  constructor(userRepository: IUserRepository) {
    this.$userRepository = userRepository;
  }

  async execute(userId: string): Promise<void> {
    await this.$userRepository.updateLastAccess(userId, new Date());
  }
}

export const updateUserLastAccessUseCase = new UpdateUserLastAccessUseCase(
  userPrismaRepository,
);

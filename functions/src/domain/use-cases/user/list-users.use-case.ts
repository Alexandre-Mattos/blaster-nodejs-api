import {UserEntity} from '@/domain/entities/user/user.entity';
import {IUserRepository} from '@/domain/repositories/user/user-repository.interface';
import {userPrismaRepository} from '@/infra/repositories/user/prisma-user-repository';

interface IListUsersRequest {
  filters?: {
    email?: string;
    roleId?: string;
    isActive?: boolean;
    companyId: string;
  };
  includes?: string[];
}

export class ListUsersUseCase {
  private $userRepository: IUserRepository;

  constructor(userRepository: IUserRepository) {
    this.$userRepository = userRepository;
  }

  async execute(request: IListUsersRequest): Promise<UserEntity[]> {
    return this.$userRepository.findAll(request.filters, request.includes);
  }
}

export const listUsersUseCase = new ListUsersUseCase(userPrismaRepository);

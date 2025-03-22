import {UserEntity} from '@/domain/entities/user/user.entity';
import {IUserRepository} from '@/domain/repositories/user/user-repository.interface';
import {firebaseAuthService} from '@/infra/firebase/firebase-authentication.service';
import {ICreateUserRequest} from '@/infra/firebase/interfaces/authentication.service.interface';
import {userPrismaRepository} from '@/infra/repositories/user/prisma-user-repository';

export class CreateUserUseCase {
  private $userRepository: IUserRepository;

  constructor(userRepository: IUserRepository) {
    this.$userRepository = userRepository;
  }

  async execute(data: ICreateUserRequest): Promise<{
    user: UserEntity;
  }> {
    const existingUser = await this.$userRepository.findAll({
      email: data.email,
    });

    if (existingUser.length > 0) {
      throw new Error('Usuário já cadastrado com este email');
    }

    const user = new UserEntity({
      email: data.email,
    });

    const created = await this.$userRepository.create(user);

    if (!created) {
      throw new Error('Erro ao criar usuário no banco de dados');
    }

    await firebaseAuthService.createUser(data.email, data.password);

    return {
      user,
    };
  }
}

export const createUserUseCase = new CreateUserUseCase(userPrismaRepository);

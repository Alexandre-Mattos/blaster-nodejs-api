import {UserEntity} from '@/domain/entities/user/user.entity';
import {IUserRepository} from '@/domain/repositories/user/user-repository.interface';
import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';
import {firebaseAuthService} from '@/infra/firebase/firebase-authentication.service';
import {ValidationError, ConflictError} from '@/infra/base/errors/base.error';
import {userPrismaRepository} from '@/infra/repositories/user/prisma-user-repository';
import {companyPrismaRepository} from '@/infra/repositories/company/prisma-company-repository';
import {CreateUserDTO} from '@/infra/dtos/user/create-user.dto';
import {createPersonUseCase} from '@/domain/use-cases/person/create-person.use-case';
import {
  CreateContactUseCase,
  createContactUseCase,
} from '../person/contact/create-contact.use-case';
import {ContactType} from '@/domain/entities/person/contact.entity';

export class CreateUserUseCase {
  private $userRepository: IUserRepository;
  private $companyRepository: ICompanyRepository;
  private $createContactUseCase: CreateContactUseCase;

  constructor(
    userRepository: IUserRepository,
    companyRepository: ICompanyRepository,
    createContactUseCase: CreateContactUseCase,
  ) {
    this.$userRepository = userRepository;
    this.$companyRepository = companyRepository;
    this.$createContactUseCase = createContactUseCase;
  }

  async execute(data: CreateUserDTO): Promise<UserEntity> {
    const existingUser = await this.$userRepository.findAll({
      email: data.email,
    });

    if (existingUser.length > 0) {
      throw new ConflictError('Usuário já cadastrado com este email');
    }

    const company = await this.$companyRepository.findById(data.companyId);

    if (!company) {
      throw new ValidationError('Empresa não encontrada');
    }

    await firebaseAuthService.createUser({
      email: data.email,
      password: data.password,
    });

    const person = await createPersonUseCase.execute({
      ...data.person,
      companyId: data.companyId,
    });

    const user = new UserEntity({
      companyId: data.companyId,
      email: data.email,
      roleId: data.roleId,
      personId: person.id,
    });

    await this.$userRepository.create(user);

    await this.$createContactUseCase.execute({
      personId: person.id,
      type: ContactType.EMAIL,
      value: data.email,
      isMain: true,
    });

    return user;
  }
}

export const createUserUseCase = new CreateUserUseCase(
  userPrismaRepository,
  companyPrismaRepository,
  createContactUseCase,
);

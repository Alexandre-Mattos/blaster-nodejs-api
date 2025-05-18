import {randomUUID} from 'crypto';
import {RoleEntity} from '@/domain/entities/role/role.entity';
import {IRoleRepository} from '@/domain/repositories/role/role-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {rolePrismaRepository} from '@/infra/repositories/role/prisma-role-repository';

interface ICreateRoleRequest {
  name: string;
  description?: string;
}

export class CreateRoleUseCase {
  private $roleRepository: IRoleRepository;

  constructor(roleRepository: IRoleRepository) {
    this.$roleRepository = roleRepository;
  }

  async execute(request: ICreateRoleRequest): Promise<RoleEntity> {
    const role = new RoleEntity({
      name: request.name,
      description: request.description,
    });

    const created = await this.$roleRepository.create(role);

    if (!created) {
      throw new ValidationError('Erro ao criar papel');
    }

    return role;
  }
}

export const createRoleUseCase = new CreateRoleUseCase(rolePrismaRepository);

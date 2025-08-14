import {RoleEntity} from '@/domain/entities/role/role.entity';
import {IRoleRepository} from '@/domain/repositories/role/role-repository.interface';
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
    const role = RoleEntity.create({
      name: request.name,
      description: request.description,
      permissionIds: [], // Inicializa vazio
    });

    await this.$roleRepository.create(role);

    return role;
  }
}

export const createRoleUseCase = new CreateRoleUseCase(rolePrismaRepository);

import {IRoleRepository} from '@/domain/repositories/role/role-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {rolePrismaRepository} from '@/infra/repositories/role/prisma-role-repository';

interface IUpdateRoleRequest {
  id: string;
  name?: string;
  description?: string;
}

export class UpdateRoleUseCase {
  private $roleRepository: IRoleRepository;

  constructor(roleRepository: IRoleRepository) {
    this.$roleRepository = roleRepository;
  }

  async execute(request: IUpdateRoleRequest): Promise<boolean> {
    const role = await this.$roleRepository.findById(request.id);

    if (!role) {
      throw new ValidationError('Papel não encontrado');
    }

    if (request.name) {
      role.name = request.name;
    }

    if (request.description !== undefined) {
      role.description = request.description;
    }

    role.updatedAt = new Date();

    return this.$roleRepository.update(request.id, role);
  }
}

export const updateRoleUseCase = new UpdateRoleUseCase(rolePrismaRepository);

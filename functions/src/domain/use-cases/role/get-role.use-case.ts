import {RoleEntity} from '@/domain/entities/role/role.entity';
import {IRoleRepository} from '@/domain/repositories/role/role-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {rolePrismaRepository} from '@/infra/repositories/role/prisma-role-repository';

interface IGetRoleRequest {
  id: string;
  includes?: string[];
}

export class GetRoleUseCase {
  private $roleRepository: IRoleRepository;

  constructor(roleRepository: IRoleRepository) {
    this.$roleRepository = roleRepository;
  }

  async execute(request: IGetRoleRequest): Promise<RoleEntity> {
    const role = await this.$roleRepository.findById(
      request.id,
      request.includes,
    );

    if (!role) {
      throw new ValidationError('Papel não encontrado');
    }

    return role;
  }
}

export const getRoleUseCase = new GetRoleUseCase(rolePrismaRepository);

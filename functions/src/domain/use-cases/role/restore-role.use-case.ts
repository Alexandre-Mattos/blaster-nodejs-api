import {IRoleRepository} from '@/domain/repositories/role/role-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {rolePrismaRepository} from '@/infra/repositories/role/prisma-role-repository';

export class RestoreRoleUseCase {
  private $roleRepository: IRoleRepository;

  constructor(roleRepository: IRoleRepository) {
    this.$roleRepository = roleRepository;
  }

  async execute(id: string): Promise<boolean> {
    const role = await this.$roleRepository.findById(id);

    if (!role) {
      throw new ValidationError('Papel não encontrado');
    }

    return this.$roleRepository.restore(id);
  }
}

export const restoreRoleUseCase = new RestoreRoleUseCase(rolePrismaRepository);

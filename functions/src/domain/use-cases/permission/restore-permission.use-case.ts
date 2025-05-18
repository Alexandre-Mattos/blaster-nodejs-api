import {IPermissionRepository} from '@/domain/repositories/permission/permission-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';

export class RestorePermissionUseCase {
  private $permissionRepository: IPermissionRepository;

  constructor(permissionRepository: IPermissionRepository) {
    this.$permissionRepository = permissionRepository;
  }

  async execute(id: string): Promise<boolean> {
    const permission = await this.$permissionRepository.findById(id);

    if (!permission) {
      throw new ValidationError('Permissão não encontrada');
    }

    return this.$permissionRepository.restore(id);
  }
}

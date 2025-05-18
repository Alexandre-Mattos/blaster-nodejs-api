import {IPermissionRepository} from '@/domain/repositories/permission/permission-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';

interface IUpdatePermissionRequest {
  id: string;
  name?: string;
  description?: string;
  module?: string;
  action?: string;
}

export class UpdatePermissionUseCase {
  private $permissionRepository: IPermissionRepository;

  constructor(permissionRepository: IPermissionRepository) {
    this.$permissionRepository = permissionRepository;
  }

  async execute(request: IUpdatePermissionRequest): Promise<boolean> {
    const permission = await this.$permissionRepository.findById(request.id);

    if (!permission) {
      throw new ValidationError('Permissão não encontrada');
    }

    permission.update(request);

    return this.$permissionRepository.update(request.id, permission);
  }
}

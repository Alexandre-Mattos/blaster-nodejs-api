import {PermissionEntity} from '@/domain/entities/permission/permission.entity';
import {IPermissionRepository} from '@/domain/repositories/permission/permission-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';

interface IGetPermissionRequest {
  id: string;
  includes?: string[];
}

export class GetPermissionUseCase {
  private $permissionRepository: IPermissionRepository;

  constructor(permissionRepository: IPermissionRepository) {
    this.$permissionRepository = permissionRepository;
  }

  async execute(request: IGetPermissionRequest): Promise<PermissionEntity> {
    const permission = await this.$permissionRepository.findById(
      request.id,
      request.includes,
    );

    if (!permission) {
      throw new ValidationError('Permissão não encontrada');
    }

    return permission;
  }
}

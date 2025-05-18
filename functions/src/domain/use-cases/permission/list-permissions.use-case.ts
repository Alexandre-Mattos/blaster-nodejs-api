import {PermissionEntity} from '@/domain/entities/permission/permission.entity';
import {
  IPermissionFilter,
  IPermissionRepository,
} from '@/domain/repositories/permission/permission-repository.interface';

interface IListPermissionsRequest {
  filters?: IPermissionFilter;
  includes?: string[];
}

export class ListPermissionsUseCase {
  private $permissionRepository: IPermissionRepository;

  constructor(permissionRepository: IPermissionRepository) {
    this.$permissionRepository = permissionRepository;
  }

  async execute(
    request: IListPermissionsRequest = {},
  ): Promise<PermissionEntity[]> {
    return this.$permissionRepository.findAll(
      request.filters,
      request.includes,
    );
  }
}

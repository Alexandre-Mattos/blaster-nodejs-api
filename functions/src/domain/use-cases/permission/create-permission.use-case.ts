import {randomUUID} from 'crypto';
import {PermissionEntity} from '@/domain/entities/permission/permission.entity';
import {IPermissionRepository} from '@/domain/repositories/permission/permission-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {permissionPrismaRepository} from '@/infra/repositories/permission/prisma-permission-repository';

interface ICreatePermissionRequest {
  name: string;
  description?: string;
  module: string;
  action: string;
}

export class CreatePermissionUseCase {
  private $permissionRepository: IPermissionRepository;

  constructor(permissionRepository: IPermissionRepository) {
    this.$permissionRepository = permissionRepository;
  }

  async execute(request: ICreatePermissionRequest): Promise<PermissionEntity> {
    const permission = new PermissionEntity({
      name: request.name,
      description: request.description,
      module: request.module,
      action: request.action,
    });

    const created = await this.$permissionRepository.create(permission);

    if (!created) {
      throw new ValidationError('Erro ao criar permissão');
    }

    return permission;
  }
}

export const createPermissionUseCase = new CreatePermissionUseCase(
  permissionPrismaRepository,
);

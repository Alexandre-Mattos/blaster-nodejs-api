import {IPermissionRepository} from '@/domain/repositories/permission/permission-repository.interface';
import {IModuleRepository} from '@/domain/repositories/module/module-repository.interface';
import {ModuleEntity} from '@/domain/entities/module/module.entity';
import {ValidationError} from '@/infra/base/errors/base.error';
import {permissionPrismaRepository} from '@/infra/repositories/permission/prisma-permission-repository';
import {moduleRepository} from '@/infra/repositories/module/prisma-module-repository';

interface IUpdatePermissionRequest {
  id: string;
  name?: string;
  description?: string;
  module?: string;
  action?: string;
}

export class UpdatePermissionUseCase {
  private $permissionRepository: IPermissionRepository;
  private $moduleRepository: IModuleRepository;

  constructor(
    permissionRepository: IPermissionRepository,
    moduleRepository: IModuleRepository,
  ) {
    this.$permissionRepository = permissionRepository;
    this.$moduleRepository = moduleRepository;
  }

  async execute(request: IUpdatePermissionRequest): Promise<boolean> {
    const permission = await this.$permissionRepository.findById(request.id);

    if (!permission) {
      throw new ValidationError('Permissão não encontrada');
    }

    if (request.name !== undefined) {
      permission.name = request.name;
    }
    if (request.description !== undefined) {
      permission.description = request.description;
    }
    if (request.module !== undefined) {
      let moduleEntity = await this.$moduleRepository.findByName(
        request.module,
      );

      if (!moduleEntity) {
        moduleEntity = ModuleEntity.create({
          name: request.module,
          description: `Module for ${request.module}`,
        });

        const moduleCreated = await this.$moduleRepository.create(moduleEntity);
        if (!moduleCreated) {
          throw new ValidationError('Erro ao criar módulo');
        }
      }

      permission.moduleId = moduleEntity.id;
    }
    if (request.action !== undefined) {
      permission.action = request.action;
    }

    return this.$permissionRepository.update(request.id, permission);
  }
}

export const updatePermissionUseCase = new UpdatePermissionUseCase(
  permissionPrismaRepository,
  moduleRepository,
);

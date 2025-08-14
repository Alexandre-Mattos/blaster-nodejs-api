import {PermissionEntity} from '@/domain/entities/permission/permission.entity';
import {ModuleEntity} from '@/domain/entities/module/module.entity';
import {IPermissionRepository} from '@/domain/repositories/permission/permission-repository.interface';
import {IModuleRepository} from '@/domain/repositories/module/module-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {permissionPrismaRepository} from '@/infra/repositories/permission/prisma-permission-repository';
import {moduleRepository} from '@/infra/repositories/module/prisma-module-repository';

interface ICreatePermissionRequest {
  name: string;
  description?: string | null;
  module: string;
  action: string;
}

export class CreatePermissionUseCase {
  private $permissionRepository: IPermissionRepository;
  private $moduleRepository: IModuleRepository;

  constructor(
    permissionRepository: IPermissionRepository,
    moduleRepository: IModuleRepository,
  ) {
    this.$permissionRepository = permissionRepository;
    this.$moduleRepository = moduleRepository;
  }

  async execute(request: ICreatePermissionRequest): Promise<PermissionEntity> {
    // Busca o módulo existente ou cria um novo
    let moduleEntity = await this.$moduleRepository.findByName(request.module);

    if (!moduleEntity) {
      // Cria um novo módulo se não existir
      moduleEntity = ModuleEntity.create({
        name: request.module,
        description: `Module for ${request.module}`,
      });

      const moduleCreated = await this.$moduleRepository.create(moduleEntity);
      if (!moduleCreated) {
        throw new ValidationError('Erro ao criar módulo');
      }
    }

    const permission = PermissionEntity.create({
      name: request.name,
      description: request.description ?? undefined,
      moduleId: moduleEntity.id,
      roleIds: [], // Inicializa vazio, roles serão atribuídas depois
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
  moduleRepository,
);

import {IRoleRepository} from '@/domain/repositories/role/role-repository.interface';
import {IPermissionRepository} from '@/domain/repositories/permission/permission-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {rolePrismaRepository} from '@/infra/repositories/role/prisma-role-repository';
import {permissionPrismaRepository} from '@/infra/repositories/permission/prisma-permission-repository';

interface IAddPermissionToRoleRequest {
  roleId: string;
  permissionIds?: string[];
  permissionNames?: string[];
}

export class AddPermissionToRoleUseCase {
  private $roleRepository: IRoleRepository;
  private $permissionRepository: IPermissionRepository;

  constructor(
    roleRepository: IRoleRepository,
    permissionRepository: IPermissionRepository,
  ) {
    this.$roleRepository = roleRepository;
    this.$permissionRepository = permissionRepository;
  }

  async execute(request: IAddPermissionToRoleRequest): Promise<boolean> {
    const role = await this.$roleRepository.findById(request.roleId);

    if (!role) {
      throw new ValidationError('Papel não encontrado');
    }

    if (!request.permissionIds && !request.permissionNames) {
      throw new ValidationError(
        'É necessário fornecer pelo menos um ID ou nome de permissão',
      );
    }

    let permissionIds: string[] = [];

    if (request.permissionIds && request.permissionIds.length > 0) {
      permissionIds = request.permissionIds;
    }

    if (request.permissionNames && request.permissionNames.length > 0) {
      const permissions = await this.$permissionRepository.findAll({
        name: request.permissionNames,
      });

      if (permissions.length === 0) {
        throw new ValidationError(
          'Nenhuma permissão encontrada com os nomes fornecidos',
        );
      }

      permissionIds = [...permissionIds, ...permissions.map(p => p.id)];
    }

    permissionIds = [...new Set(permissionIds)];

    for (const permissionId of permissionIds) {
      const permission =
        await this.$permissionRepository.findById(permissionId);
      if (!permission) {
        throw new ValidationError(
          `Permissão com ID ${permissionId} não encontrada`,
        );
      }
    }

    const results = await Promise.all(
      permissionIds.map(permissionId =>
        this.$roleRepository.addPermission(request.roleId, permissionId),
      ),
    );

    return !results.includes(false);
  }
}

export const addPermissionToRoleUseCase = new AddPermissionToRoleUseCase(
  rolePrismaRepository,
  permissionPrismaRepository,
);

import {Request, Response} from 'express';
import {
  AddPermissionToRoleUseCase,
  addPermissionToRoleUseCase,
} from '@/domain/use-cases/role/add-permission-to-role.use-case';

export class AddPermissionToRoleController {
  private $addPermissionToRoleUseCase: AddPermissionToRoleUseCase;

  constructor(addPermissionToRoleUseCase: AddPermissionToRoleUseCase) {
    this.$addPermissionToRoleUseCase = addPermissionToRoleUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {roleId, permissionIds, permissionNames} = request.body;

    const result = await this.$addPermissionToRoleUseCase.execute({
      roleId,
      permissionIds,
      permissionNames,
    });

    return response.status(200).json(result);
  }
}

export const addPermissionToRoleController = new AddPermissionToRoleController(
  addPermissionToRoleUseCase,
);

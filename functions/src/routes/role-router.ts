import {Router} from 'express';
import {createRoleController} from '@/controllers/role/create-role.controller';
import {getRoleController} from '@/controllers/role/get-role.controller';
import {listRolesController} from '@/controllers/role/list-roles.controller';
import {updateRoleController} from '@/controllers/role/update-role.controller';
import {deleteRoleController} from '@/controllers/role/delete-role.controller';
import {restoreRoleController} from '@/controllers/role/restore-role.controller';
import {addPermissionToRoleController} from '@/controllers/role/add-permission-to-role.controller';

export class RoleRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.post(
      '/',
      createRoleController.handle.bind(createRoleController),
    );

    this._router.get('/:id', getRoleController.handle.bind(getRoleController));
    this._router.get('/', listRolesController.handle.bind(listRolesController));
    this._router.put(
      '/:id',
      updateRoleController.handle.bind(updateRoleController),
    );
    this._router.delete(
      '/:id',
      deleteRoleController.handle.bind(deleteRoleController),
    );
    this._router.post(
      '/:id/restore',
      restoreRoleController.handle.bind(restoreRoleController),
    );
    this._router.post(
      '/:id/permissions',
      addPermissionToRoleController.handle.bind(addPermissionToRoleController),
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const roleRouter = new RoleRouter().router;

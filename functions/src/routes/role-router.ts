import {Router} from 'express';
import {createRoleController} from '@/controllers/role/create-role.controller';
import {getRoleController} from '@/controllers/role/get-role.controller';
import {listRolesController} from '@/controllers/role/list-roles.controller';
import {updateRoleController} from '@/controllers/role/update-role.controller';
import {deleteRoleController} from '@/controllers/role/delete-role.controller';
import {restoreRoleController} from '@/controllers/role/restore-role.controller';
import {addPermissionToRoleController} from '@/controllers/role/add-permission-to-role.controller';
import {authorizeUserMiddleware} from '@/infra/middlewares/authorize-user.middleware';

export class RoleRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.post(
      '/',
      authorizeUserMiddleware('role', 'create'),
      async (req, res) => {
        await createRoleController.handle(req, res);
      },
    );

    this._router.get(
      '/:id',
      authorizeUserMiddleware('role', 'read'),
      async (req, res) => {
        await getRoleController.handle(req, res);
      },
    );
    this._router.get(
      '/',
      authorizeUserMiddleware('role', 'read'),
      async (req, res) => {
        await listRolesController.handle(req, res);
      },
    );
    this._router.put(
      '/:id',
      authorizeUserMiddleware('role', 'update'),
      async (req, res) => {
        await updateRoleController.handle(req, res);
      },
    );
    this._router.delete(
      '/:id',
      authorizeUserMiddleware('role', 'delete'),
      async (req, res) => {
        await deleteRoleController.handle(req, res);
      },
    );
    this._router.post(
      '/:id/restore',
      authorizeUserMiddleware('role', 'restore'),
      async (req, res) => {
        await restoreRoleController.handle(req, res);
      },
    );
    this._router.post(
      '/:id/permissions',
      authorizeUserMiddleware('permission', 'create'),
      authorizeUserMiddleware('role', 'update'),
      async (req, res) => {
        await addPermissionToRoleController.handle(req, res);
      },
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const roleRouter = new RoleRouter().router;

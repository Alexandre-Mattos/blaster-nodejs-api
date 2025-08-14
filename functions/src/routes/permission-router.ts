import {Router} from 'express';
import {createPermissionController} from '@/controllers/permission/create-permission.controller';
import {authorizeUserMiddleware} from '@/infra/middlewares/authorize-user.middleware';

export class PermissionRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.post(
      '/',
      authorizeUserMiddleware('permission', 'create'),
      async (req, res) => {
        await createPermissionController.handle(req, res);
      },
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const permissionRouter = new PermissionRouter().router;

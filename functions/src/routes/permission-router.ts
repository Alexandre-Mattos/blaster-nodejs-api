import {Router} from 'express';
import {createPermissionController} from '@/controllers/permission/create-permission.controller';

export class PermissionRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.post(
      '/',
      createPermissionController.handle.bind(createPermissionController),
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const permissionRouter = new PermissionRouter().router;

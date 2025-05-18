import {Router} from 'express';
import {createUserController} from '@/controllers/user/create-user.controller';

export class UserRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.post(
      '/',
      createUserController.handle.bind(createUserController),
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const userRouter = new UserRouter().router;

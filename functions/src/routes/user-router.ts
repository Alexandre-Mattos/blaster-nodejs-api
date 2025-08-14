import {Router} from 'express';
import {createUserController} from '@/controllers/user/create-user.controller';
import {authorizeUserMiddleware} from '@/infra/middlewares/authorize-user.middleware';

export class UserRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.post(
      '/',
      authorizeUserMiddleware('user', 'create'),
      async (req, res) => {
        await createUserController.handle(req, res);
      },
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const userRouter = new UserRouter().router;

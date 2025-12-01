import {Router} from 'express';
import {createUserController} from '@/controllers/user/create-user.controller';
import {listUsersController} from '@/controllers/user/list-users.controller';
import {authorizeUserMiddleware} from '@/infra/middlewares/authorize-user.middleware';
import {asyncHandler} from '@/utils/async-handler';

export class UserRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.get(
      '/',
      authorizeUserMiddleware('user', 'read'),
      asyncHandler(async (req, res) => {
        await listUsersController.handle(req, res);
      }),
    );

    this._router.post(
      '/',
      authorizeUserMiddleware('user', 'create'),
      asyncHandler(async (req, res) => {
        await createUserController.handle(req, res);
      }),
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const userRouter = new UserRouter().router;

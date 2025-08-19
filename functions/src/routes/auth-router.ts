import {Router} from 'express';
import {loginController} from '@/infra/controllers/auth/login.controller';
import {getAuthorizedUserController} from '@/infra/controllers/auth/get-authorized-user.controller';
import {authenticateUserMiddleware} from '@/infra/middlewares/auth.middleware';
import {asyncHandler} from '@/utils/async-handler';

export class AuthRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.post(
      '/login',
      asyncHandler(async (req, res) => {
        await loginController.handle(req, res);
      }),
    );

    this._router.get(
      '/authenticated-user',
      authenticateUserMiddleware(),
      asyncHandler(async (req, res) => {
        await getAuthorizedUserController.handle(req, res);
      }),
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const authRouter = new AuthRouter().router;

import {Router} from 'express';
import {loginController} from '@/infra/controllers/auth/login.controller';

export class AuthRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.post('/login', async (req, res) => {
      await loginController.handle(req, res);
    });
  }

  get router(): Router {
    return this._router;
  }
}

export const authRouter = new AuthRouter().router;

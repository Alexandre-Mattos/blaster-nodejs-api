import {Router} from 'express';
import {authRouter} from './auth-router';
import {companyRouter} from './company-router';
import {permissionRouter} from './permission-router';
import {roleRouter} from './role-router';
import {userRouter} from './user-router';
import {personRouter} from './person-router';
import {authUserMiddleware} from '@/infra/middlewares/auth.middleware';

export class ApiRouter {
  public static API_ROUTE = '/api/v1';

  private readonly _router: Router;

  constructor() {
    this._router = Router();
  }

  public static build() {
    return new ApiRouter().bindPublicRoutes().bindAuthRoutes()._router;
  }

  public bindPublicRoutes(): this {
    const publicRouter = Router();

    publicRouter.use('/auth', authRouter);

    this._router.use(publicRouter);

    return this;
  }

  public bindAuthRoutes(): this {
    const authRouter = Router();

    authRouter.use(authUserMiddleware);

    authRouter.use('/companies', companyRouter);
    authRouter.use('/roles', roleRouter);
    authRouter.use('/permissions', permissionRouter);
    authRouter.use('/users', userRouter);
    authRouter.use('/persons', personRouter);

    this._router.use(authRouter);

    return this;
  }

  get router(): Router {
    return this._router;
  }
}
export const apiRouter = new ApiRouter();

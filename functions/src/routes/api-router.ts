import {Router} from 'express';
import {authRouter} from './auth-router';
import {companyRouter} from './company-router';
import {permissionRouter} from './permission-router';
import {roleRouter} from './role-router';
import {userRouter} from './user-router';
import {personRouter} from './person-router';

export class ApiRouter {
  public static API_ROUTE = '/api/v1';

  private readonly _router: Router;

  constructor() {
    this._router = Router();
  }

  public static build() {
    return new ApiRouter().bindRoutes().bindAuthRoutes()._router;
  }

  public bindRoutes(): this {
    const baseRouter = Router();

    this._router.use(baseRouter);
    this._router.use('/auth', authRouter);

    return this;
  }

  public bindAuthRoutes(): this {
    const authRouter = Router();

    this._router.use(authRouter);
    this._router.use('/companies', companyRouter);
    this._router.use('/roles', roleRouter);
    this._router.use('/permissions', permissionRouter);
    this._router.use('/users', userRouter);
    this._router.use('/persons', personRouter);

    return this;
  }

  get router(): Router {
    return this._router;
  }
}

export const apiRouter = new ApiRouter().bindAuthRoutes().router;

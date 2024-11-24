import {Router} from 'express';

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

    return this;
  }

  public bindAuthRoutes(): this {
    const authRouter = Router();

    this._router.use(authRouter);

    return this;
  }
}

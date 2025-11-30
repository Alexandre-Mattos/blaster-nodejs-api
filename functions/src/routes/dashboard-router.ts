import {Router} from 'express';

class DashboardRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {}

  get router(): Router {
    return this._router;
  }
}

export const dashboardRouter = new DashboardRouter().router;

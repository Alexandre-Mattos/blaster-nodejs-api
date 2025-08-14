import express, {Express as ExpressApplication} from 'express';
import cors from 'cors';
import {ApiRouter} from './routes/api-router';
import {
  errorHandler,
  notFoundHandler,
} from './infra/middlewares/error-handler.middleware';

export class Application {
  api: ExpressApplication;

  private static instance: Application | null = null;

  private constructor() {
    this.api = express();
  }

  static build(): Application {
    if (!this.instance) {
      this.instance = new Application()
        .bindMiddlewares()
        .bindRoutes()
        .bindErrorHandlers();
    }

    return this.instance;
  }

  bindRoutes() {
    console.log('Application: Binding API routes to', ApiRouter.API_ROUTE);
    this.api.use(ApiRouter.API_ROUTE, ApiRouter.build());
    console.log('Application: API routes bound successfully');

    return this;
  }

  bindMiddlewares(): this {
    this.api.use(express.json());
    this.api.use(
      cors({
        origin: true,
      }),
    );
    this.api.use(
      express.urlencoded({
        extended: true,
      }),
    );

    return this;
  }

  bindErrorHandlers(): this {
    this.api.use(notFoundHandler);
    this.api.use(errorHandler);

    return this;
  }

  getServer(): ExpressApplication {
    return this.api;
  }
}

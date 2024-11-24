import cors from 'cors';
import express, { Application as ExpressApplication } from 'express';

import { ApiRouter } from './routes/api-router';
export class Application {
  api: ExpressApplication;

  private static instance: Application | null = null;

  private constructor() {
    this.api = express();
  }

  static build(): Application {
    if (!this.instance) {
      this.instance = new Application().bindMiddlewares().bindRoutes();
    }

    return this.instance;
  }

  bindRoutes() {
    this.api.use(ApiRouter.API_ROUTE, ApiRouter.build());

    return this;
  }

  bindMiddlewares(): this {
    this.api.use(express.json());
    this.api.use(
      cors({
        origin: true,
      })
    );
    this.api.use(
      express.urlencoded({
        extended: true,
      })
    );

    return this;
  }

  getServer(): express.Application {
    return this.api;
  }
}

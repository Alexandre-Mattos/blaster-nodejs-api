import {Router} from 'express';
import {createPropertyController} from '@/controllers/property/create-property.controller';
import {getPropertyController} from '@/controllers/property/get-property.controller';
import {listPropertiesController} from '@/controllers/property/list-properties.controller';
import {updatePropertyController} from '@/controllers/property/update-property.controller';
import {deletePropertyController} from '@/controllers/property/delete-property.controller';
import {restorePropertyController} from '@/controllers/property/restore-property.controller';
import {authorizeUserMiddleware} from '@/infra/middlewares/authorize-user.middleware';

export class PropertyRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    console.log('PropertyRouter: Setting up routes...');

    this._router.post(
      '/',
      authorizeUserMiddleware('property', 'create'),
      async (req, res) => {
        console.log('PropertyRouter: POST / route hit');
        await createPropertyController.handle(req, res);
      },
    );

    this._router.get(
      '/',
      authorizeUserMiddleware('property', 'read'),
      async (req, res) => {
        await listPropertiesController.handle(req, res);
      },
    );

    this._router.get(
      '/:id',
      authorizeUserMiddleware('property', 'read'),
      async (req, res) => {
        await getPropertyController.handle(req, res);
      },
    );

    this._router.put(
      '/:id',
      authorizeUserMiddleware('property', 'update'),
      async (req, res) => {
        await updatePropertyController.handle(req, res);
      },
    );

    this._router.delete(
      '/:id',
      authorizeUserMiddleware('property', 'delete'),
      async (req, res) => {
        await deletePropertyController.handle(req, res);
      },
    );

    this._router.patch(
      '/:id/restore',
      authorizeUserMiddleware('property', 'update'),
      async (req, res) => {
        await restorePropertyController.handle(req, res);
      },
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const propertyRouter = new PropertyRouter().router;

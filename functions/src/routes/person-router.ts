import {createPersonController} from '@/controllers/person/create-person.controller';
import {deletePersonController} from '@/controllers/person/delete-person.controller';
import {getPersonController} from '@/controllers/person/get-person.controller';
import {listPersonsController} from '@/controllers/person/list-persons.controller';
import {restorePersonController} from '@/controllers/person/restore-person.controller';
import {updatePersonController} from '@/controllers/person/update-person.controller';
import {Router} from 'express';
import {authorizeUserMiddleware} from '@/infra/middlewares/authorize-user.middleware';

export class PersonRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.post(
      '/',
      authorizeUserMiddleware('person', 'create'),
      async (req, res) => {
        await createPersonController.handle(req, res);
      },
    );
    this._router.get(
      '/:id',
      authorizeUserMiddleware('person', 'read'),
      async (req, res) => {
        await getPersonController.handle(req, res);
      },
    );
    this._router.get(
      '/',
      authorizeUserMiddleware('person', 'list'),
      async (req, res) => {
        await listPersonsController.handle(req, res);
      },
    );
    this._router.put(
      '/:id',
      authorizeUserMiddleware('person', 'update'),
      async (req, res) => {
        await updatePersonController.handle(req, res);
      },
    );
    this._router.delete(
      '/:id',
      authorizeUserMiddleware('person', 'delete'),
      async (req, res) => {
        await deletePersonController.handle(req, res);
      },
    );
    this._router.post(
      '/:id/restore',
      authorizeUserMiddleware('person', 'restore'),
      async (req, res) => {
        await restorePersonController.handle(req, res);
      },
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const personRouter = new PersonRouter().router;

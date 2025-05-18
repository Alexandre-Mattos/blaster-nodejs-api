import {
  createPersonController,
  CreatePersonController,
} from '@/controllers/person/create-person.controller';
import {deletePersonController} from '@/controllers/person/delete-person.controller';
import {getPersonController} from '@/controllers/person/get-person.controller';
import {listPersonsController} from '@/controllers/person/list-persons.controller';
import {restorePersonController} from '@/controllers/person/restore-person.controller';
import {updatePersonController} from '@/controllers/person/update-person.controller';
import {Router} from 'express';

export class PersonRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.post(
      '/',
      createPersonController.handle.bind(createPersonController),
    );
    this._router.get(
      '/:id',
      getPersonController.handle.bind(getPersonController),
    );
    this._router.get(
      '/',
      listPersonsController.handle.bind(listPersonsController),
    );
    this._router.put(
      '/:id',
      updatePersonController.handle.bind(updatePersonController),
    );
    this._router.delete(
      '/:id',
      deletePersonController.handle.bind(deletePersonController),
    );
    this._router.post(
      '/:id/restore',
      restorePersonController.handle.bind(restorePersonController),
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const personRouter = new PersonRouter().router;

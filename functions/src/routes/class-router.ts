import {Router} from 'express';
import {createClassController} from '../controllers/class/create-class.controller';
import {getClassController} from '../controllers/class/get-class.controller';
import {deleteClassController} from '../controllers/class/delete-class.controller';
import {listClassesController} from '../controllers/class/list-classes.controller';

class ClassRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    // Criar aula
    this._router.post(
      '/',
      createClassController.handle.bind(createClassController),
    );

    // Listar aulas
    this._router.get(
      '/',
      listClassesController.handle.bind(listClassesController),
    );

    // Buscar aula por ID
    this._router.get(
      '/:id',
      getClassController.handle.bind(getClassController),
    );

    // Deletar aula
    this._router.delete(
      '/:id',
      deleteClassController.handle.bind(deleteClassController),
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const classRouter = new ClassRouter().router;

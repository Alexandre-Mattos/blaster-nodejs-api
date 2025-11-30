import {Router} from 'express';
import {createLessonController} from '../controllers/lesson/create-lesson.controller';

class LessonRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    // Criar lição
    this._router.post(
      '/',
      createLessonController.handle.bind(createLessonController),
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const lessonRouter = new LessonRouter().router;

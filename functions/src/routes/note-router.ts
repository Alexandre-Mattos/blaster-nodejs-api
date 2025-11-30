import {Router} from 'express';
import {createNoteController} from '../controllers/note/create-note.controller';

class NoteRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    // Criar nota
    this._router.post(
      '/',
      createNoteController.handle.bind(createNoteController),
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const noteRouter = new NoteRouter().router;

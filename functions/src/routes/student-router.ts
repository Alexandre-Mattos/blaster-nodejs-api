import {Router} from 'express';
import {createStudentController} from '../controllers/student/create-student.controller';
import {getStudentController} from '../controllers/student/get-student.controller';
import {listStudentsController} from '../controllers/student/list-students.controller';
import {updateStudentController} from '../controllers/student/update-student.controller';
import {deleteStudentController} from '../controllers/student/delete-student.controller';

class StudentRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.post(
      '/',
      createStudentController.handle.bind(createStudentController),
    );
    this._router.get(
      '/:id',
      getStudentController.handle.bind(getStudentController),
    );
    this._router.get(
      '/',
      listStudentsController.handle.bind(listStudentsController),
    );
    this._router.put(
      '/:id',
      updateStudentController.handle.bind(updateStudentController),
    );
    this._router.delete(
      '/:id',
      deleteStudentController.handle.bind(deleteStudentController),
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const studentRouter = new StudentRouter().router;

import {Router} from 'express';
import {authRouter} from './auth-router';
import {companyRouter} from './company-router';
import {permissionRouter} from './permission-router';
import {roleRouter} from './role-router';
import {userRouter} from './user-router';
import {personRouter} from './person-router';
import {studentRouter} from './student-router';
import {lessonRouter} from './lesson-router';
import {classRouter} from './class-router';
import {noteRouter} from './note-router';
import {dashboardRouter} from './dashboard-router';
import {propertyRouter} from './property-router';
import {bookingRouter} from './booking-router';
import {authenticateUserMiddleware} from '@/middlewares/authenticate-user.middleware';

export class ApiRouter {
  public static API_ROUTE = '/api/v1';

  private readonly _router: Router;

  constructor() {
    this._router = Router();
  }

  public static build() {
    return new ApiRouter().bindPublicRoutes().bindAuthRoutes()._router;
  }

  public bindPublicRoutes(): this {
    const publicRouter = Router();

    publicRouter.use('/auth', authRouter);

    this._router.use(publicRouter);

    return this;
  }
  public bindAuthRoutes(): this {
    const authRouter = Router();

    authRouter.use(authenticateUserMiddleware.handle);

    authRouter.use('/companies', companyRouter);
    authRouter.use('/roles', roleRouter);
    authRouter.use('/permissions', permissionRouter);
    authRouter.use('/users', userRouter);
    authRouter.use('/persons', personRouter);
    authRouter.use('/students', studentRouter);
    authRouter.use('/lessons', lessonRouter);
    authRouter.use('/classes', classRouter);
    authRouter.use('/notes', noteRouter);
    authRouter.use('/dashboard', dashboardRouter);
    authRouter.use('/properties', propertyRouter);
    authRouter.use('/bookings', bookingRouter);

    this._router.use(authRouter);

    return this;
  }

  get router(): Router {
    return this._router;
  }
}
export const apiRouter = new ApiRouter();

import {Router} from 'express';
import {createBookingController} from '@/controllers/booking/create-booking.controller';
import {getBookingController} from '@/controllers/booking/get-booking.controller';
import {updateBookingController} from '@/controllers/booking/update-booking.controller';
import {cancelBookingController} from '@/controllers/booking/cancel-booking.controller';
import {confirmBookingController} from '@/controllers/booking/confirm-booking.controller';
import {authorizeUserMiddleware} from '@/infra/middlewares/authorize-user.middleware';
import {listBookingsController} from '@/controllers/booking/list-bookings.controller';
import {asyncHandler} from '@/utils/async-handler';

export class BookingRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.post(
      '/',
      authorizeUserMiddleware('booking', 'create'),
      asyncHandler(async (req, res) => {
        await createBookingController.handle(req, res);
      }),
    );

    this._router.get(
      '/',
      authorizeUserMiddleware('booking', 'read'),
      asyncHandler(async (req, res) => {
        await listBookingsController.handle(req, res);
      }),
    );

    this._router.get(
      '/:id',
      authorizeUserMiddleware('booking', 'read'),
      asyncHandler(async (req, res) => {
        await getBookingController.handle(req, res);
      }),
    );

    this._router.put(
      '/:id',
      authorizeUserMiddleware('booking', 'update'),
      asyncHandler(async (req, res) => {
        await updateBookingController.handle(req, res);
      }),
    );

    this._router.patch(
      '/:id/cancel',
      authorizeUserMiddleware('booking', 'update'),
      asyncHandler(async (req, res) => {
        await cancelBookingController.handle(req, res);
      }),
    );

    this._router.patch(
      '/:id/confirm',
      authorizeUserMiddleware('booking', 'update'),
      asyncHandler(async (req, res) => {
        await confirmBookingController.handle(req, res);
      }),
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const bookingRouter = new BookingRouter().router;

import {Router} from 'express';
import {createCompanyController} from '@/controllers/company/create-company.controller';
import {updateCompanyController} from '@/controllers/company/update-company.controller';
import {addSubsidiaryController} from '@/controllers/company/add-subsidiary.controller';
import {removeSubsidiaryController} from '@/controllers/company/remove-subsidiary.controller';
import {listSubsidiariesController} from '@/controllers/company/list-subsidiaries.controller';
import {authorizeUserMiddleware} from '@/infra/middlewares/authorize-user.middleware';

export class CompanyRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.post(
      '/',
      authorizeUserMiddleware('company', 'create'),
      async (req, res) => {
        await createCompanyController.handle(req, res);
      },
    );
    this._router.put(
      '/:id',
      authorizeUserMiddleware('company', 'update'),
      async (req, res) => {
        await updateCompanyController.handle(req, res);
      },
    );
    this._router.post(
      '/subsidiary',
      authorizeUserMiddleware('company', 'manage'),
      async (req, res) => {
        await addSubsidiaryController.handle(req, res);
      },
    );
    this._router.delete(
      '/subsidiary',
      authorizeUserMiddleware('company', 'manage'),
      async (req, res) => {
        await removeSubsidiaryController.handle(req, res);
      },
    );
    this._router.get(
      '/:id/subsidiaries',
      authorizeUserMiddleware('company', 'read'),
      async (req, res) => {
        await listSubsidiariesController.handle(req, res);
      },
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const companyRouter = new CompanyRouter().router;

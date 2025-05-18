import {Router} from 'express';
import {createCompanyController} from '@/controllers/company/create-company.controller';
import {updateCompanyController} from '@/controllers/company/update-company.controller';
import {addSubsidiaryController} from '@/controllers/company/add-subsidiary.controller';
import {removeSubsidiaryController} from '@/controllers/company/remove-subsidiary.controller';
import {listSubsidiariesController} from '@/controllers/company/list-subsidiaries.controller';

export class CompanyRouter {
  private readonly _router: Router;

  constructor() {
    this._router = Router();
    this.setupRoutes();
  }

  private setupRoutes(): void {
    this._router.post(
      '/',
      createCompanyController.handle.bind(createCompanyController),
    );
    this._router.put(
      '/:id',
      updateCompanyController.handle.bind(updateCompanyController),
    );
    this._router.post(
      '/subsidiary',
      addSubsidiaryController.handle.bind(addSubsidiaryController),
    );
    this._router.delete(
      '/subsidiary',
      removeSubsidiaryController.handle.bind(removeSubsidiaryController),
    );
    this._router.get(
      '/:id/subsidiaries',
      listSubsidiariesController.handle.bind(listSubsidiariesController),
    );
  }

  get router(): Router {
    return this._router;
  }
}

export const companyRouter = new CompanyRouter().router;

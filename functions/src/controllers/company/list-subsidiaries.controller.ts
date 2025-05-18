import {Request, Response} from 'express';
import {
  ListSubsidiariesUseCase,
  listSubsidiariesUseCase,
} from '@/domain/use-cases/company/list-subsidiaries.use-case';
import {BaseController} from '../base.controller';

export class ListSubsidiariesController {
  private readonly listSubsidiariesUseCase: ListSubsidiariesUseCase;

  constructor(listSubsidiariesUseCase: ListSubsidiariesUseCase) {
    super();
    this.listSubsidiariesUseCase = listSubsidiariesUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    try {
      const {id} = request.params;
      const includes = request.query.includes
        ? String(request.query.includes).split(',')
        : undefined;

      const subsidiaries = await listSubsidiariesUseCase.execute({
        companyId: id,
        includes,
      });

      return response.status(200).json(subsidiaries);
    } catch (error) {
      return this.handleError(error as Error, response);
    }
  }
}

export const listSubsidiariesController = new ListSubsidiariesController(
  listSubsidiariesUseCase,
);

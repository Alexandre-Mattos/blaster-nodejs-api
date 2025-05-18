import {Request, Response} from 'express';
import {
  ListSubsidiariesUseCase,
  listSubsidiariesUseCase,
} from '@/domain/use-cases/company/list-subsidiaries.use-case';

export class ListSubsidiariesController {
  private $listSubsidiariesUseCase: ListSubsidiariesUseCase;

  constructor(listSubsidiariesUseCase: ListSubsidiariesUseCase) {
    this.$listSubsidiariesUseCase = listSubsidiariesUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;

    const subsidiaries = await this.$listSubsidiariesUseCase.execute({
      companyId: id,
      includes: [],
    });

    return response.status(200).json(subsidiaries);
  }
}

export const listSubsidiariesController = new ListSubsidiariesController(
  listSubsidiariesUseCase,
);

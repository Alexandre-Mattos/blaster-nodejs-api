import {Request, Response} from 'express';
import {
  addSubsidiaryUseCase,
  AddSubsidiaryUseCase,
} from '@/domain/use-cases/company/add-subsidiary.use-case';
import {AddSubsidiaryDTO} from '@/dtos/company.dto';
import {validateDTO} from '@/utils/validate.dto';

export class AddSubsidiaryController {
  private $addSubsidiaryUseCase: AddSubsidiaryUseCase;

  constructor(addSubsidiaryUseCase: AddSubsidiaryUseCase) {
    this.$addSubsidiaryUseCase = addSubsidiaryUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const data = validateDTO(AddSubsidiaryDTO, request.body);

    const result = await this.$addSubsidiaryUseCase.execute(data);

    if (result) {
      return response.status(200).json({
        message: 'Subsidiária adicionada com sucesso',
      });
    } else {
      return response.status(400).json({
        message: 'Não foi possível adicionar a subsidiária',
        code: 'OPERATION_FAILED',
      });
    }
  }
}

export const addSubsidiaryController = new AddSubsidiaryController(
  addSubsidiaryUseCase,
);

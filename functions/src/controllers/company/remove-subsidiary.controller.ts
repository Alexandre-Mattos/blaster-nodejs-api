import {Request, Response} from 'express';
import {
  removeSubsidiaryUseCase,
  RemoveSubsidiaryUseCase,
} from '@/domain/use-cases/company/remove-subsidiary.use-case';
import {RemoveSubsidiaryDTO} from '@/dtos/company.dto';
import {validateDTO} from '@/utils/validate.dto';

export class RemoveSubsidiaryController {
  private $removeSubsidiaryUseCase: RemoveSubsidiaryUseCase;

  constructor(removeSubsidiaryUseCase: RemoveSubsidiaryUseCase) {
    this.$removeSubsidiaryUseCase = removeSubsidiaryUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const data = validateDTO(RemoveSubsidiaryDTO, request.body);

    const result = await this.$removeSubsidiaryUseCase.execute(data);

    if (result) {
      return response.status(200).json({
        message: 'Relação de subsidiária removida com sucesso',
      });
    } else {
      return response.status(400).json({
        message: 'Não foi possível remover a relação de subsidiária',
        code: 'OPERATION_FAILED',
      });
    }
  }
}

export const removeSubsidiaryController = new RemoveSubsidiaryController(
  removeSubsidiaryUseCase,
);

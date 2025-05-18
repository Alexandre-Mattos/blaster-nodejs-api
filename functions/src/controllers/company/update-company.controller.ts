import {Request, Response} from 'express';
import {
  updateCompanyUseCase,
  UpdateCompanyUseCase,
} from '@/domain/use-cases/company/update-company.use-case';
import {UpdateCompanyDTO} from '@/dtos/company.dto';
import {validateDTO} from '@/utils/validate.dto';

export class UpdateCompanyController {
  private $updateCompanyUseCase: UpdateCompanyUseCase;

  constructor(updateCompanyUseCase: UpdateCompanyUseCase) {
    this.$updateCompanyUseCase = updateCompanyUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;
    const data = validateDTO(UpdateCompanyDTO, request.body);

    await this.$updateCompanyUseCase.execute(id, data);

    return response.status(200).json({
      message: 'Empresa atualizada com sucesso',
    });
  }
}

export const updateCompanyController = new UpdateCompanyController(
  updateCompanyUseCase,
);

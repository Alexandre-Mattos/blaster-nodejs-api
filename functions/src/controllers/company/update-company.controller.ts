import {Request, Response} from 'express';
import {
  updateCompanyUseCase,
  UpdateCompanyUseCase,
} from '@/domain/use-cases/company/update-company.use-case';
import {BaseController} from '../base.controller';
import {UpdateCompanyDTO} from '@/dtos/company.dto';
import {validateDTO} from '@/utils/validate.dto';

export class UpdateCompanyController {
  private updateCompanyUseCase: UpdateCompanyUseCase;

  constructor(updateCompanyUseCase: UpdateCompanyUseCase) {
    super();
    this.updateCompanyUseCase = updateCompanyUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    try {
      const {id} = request.params;
      const data = validateDTO(UpdateCompanyDTO, request.body);

      const result = await this.updateCompanyUseCase.execute(id, data);

      if (result) {
        return response.status(200).json({
          message: 'Empresa atualizada com sucesso',
        });
      } else {
        return response.status(400).json({
          message: 'Não foi possível atualizar a empresa',
          code: 'OPERATION_FAILED',
        });
      }
    } catch (error) {
      return this.handleError(error as Error, response);
    }
  }
}

export const updateCompanyController = new UpdateCompanyController(
  updateCompanyUseCase,
);

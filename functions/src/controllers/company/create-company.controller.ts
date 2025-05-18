import {Request, Response} from 'express';
import {
  createCompanyUseCase,
  CreateCompanyUseCase,
} from '@/domain/use-cases/company/create-company.use-case';
import {BaseController} from '../base.controller';
import {CreateCompanyDTO} from '@/dtos/company.dto';
import {validateDTO} from '@/utils/validate.dto';

export class CreateCompanyController {
  constructor(private createCompanyUseCase: CreateCompanyUseCase) {
    super();
  }

  async handle(request: Request, response: Response): Promise<Response> {
    try {
      const data = validateDTO(CreateCompanyDTO, request.body);

      const company = await this.createCompanyUseCase.execute(data);

      return response.status(201).json(company);
    } catch (error) {
      return this.handleError(error as Error, response);
    }
  }
}

export const createCompanyController = new CreateCompanyController(
  createCompanyUseCase,
);

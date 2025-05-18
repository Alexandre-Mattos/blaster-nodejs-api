import {Request, Response} from 'express';
import {
  createCompanyUseCase,
  CreateCompanyUseCase,
} from '@/domain/use-cases/company/create-company.use-case';
import {CreateCompanyDTO} from '@/dtos/company.dto';
import {validateDTO} from '@/utils/validate.dto';

export class CreateCompanyController {
  private $createCompanyUseCase: CreateCompanyUseCase;

  constructor(createCompanyUseCase: CreateCompanyUseCase) {
    this.$createCompanyUseCase = createCompanyUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const data = validateDTO(CreateCompanyDTO, request.body);

    const company = await this.$createCompanyUseCase.execute(data);

    return response.status(201).json(company);
  }
}

export const createCompanyController = new CreateCompanyController(
  createCompanyUseCase,
);

import {Request, Response} from 'express';
import {
  createPersonUseCase,
  CreatePersonUseCase,
} from '@/domain/use-cases/person/create-person.use-case';
import {BaseController} from '../base.controller';
import {validateDTO} from '@/utils/validate.dto';
import {CreatePersonDTO} from '@/dtos/person.dto';

export class CreatePersonController {
  private readonly createPersonUseCase: CreatePersonUseCase;

  constructor(createPersonUseCase: CreatePersonUseCase) {
    super();
    this.createPersonUseCase = createPersonUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const data = validateDTO(CreatePersonDTO, request.body);

    const person = await this.createPersonUseCase.execute(data);

    return response.status(201).json(person);
  }
}

export const createPersonController = new CreatePersonController(
  createPersonUseCase,
);

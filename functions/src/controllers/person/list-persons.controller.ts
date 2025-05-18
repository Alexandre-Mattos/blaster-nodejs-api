import {Request, Response} from 'express';
import {
  listPersonsUseCase,
  ListPersonsUseCase,
} from '@/domain/use-cases/person/list-persons.use-case';
import {BaseController} from '../base.controller';
import {validateDTO} from '@/utils/validate.dto';
import {PersonFilterDTO} from '@/dtos/person.dto';

export class ListPersonsController {
  constructor(private listPersonsUseCase: ListPersonsUseCase) {
    super();
  }

  async handle(request: Request, response: Response): Promise<Response> {
    try {
      const filters = validateDTO(PersonFilterDTO, request.query);

      const persons = await this.listPersonsUseCase.execute({
        filters,
        includes: [],
      });

      return response.status(200).json(persons);
    } catch (error) {
      return this.handleError(error as Error, response);
    }
  }
}

export const listPersonsController = new ListPersonsController(
  listPersonsUseCase,
);

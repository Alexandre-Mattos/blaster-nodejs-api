import {Request, Response} from 'express';
import {
  listPersonsUseCase,
  ListPersonsUseCase,
} from '@/domain/use-cases/person/list-persons.use-case';
import {validateDTO} from '@/utils/validate.dto';
import {PersonFilterDTO} from '@/dtos/person.dto';

export class ListPersonsController {
  private $listPersonsUseCase: ListPersonsUseCase;

  constructor(listPersonsUseCase: ListPersonsUseCase) {
    this.$listPersonsUseCase = listPersonsUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const filters = validateDTO(PersonFilterDTO, request.query);

    const persons = await this.$listPersonsUseCase.execute({
      filters,
      includes: ['contacts', 'address'],
    });

    return response.status(200).json(persons);
  }
}

export const listPersonsController = new ListPersonsController(
  listPersonsUseCase,
);

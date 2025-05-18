import {Request, Response} from 'express';
import {
  getPersonUseCase,
  GetPersonUseCase,
} from '@/domain/use-cases/person/get-person.use-case';

export class GetPersonController {
  private $getPersonUseCase: GetPersonUseCase;

  constructor(getPersonUseCase: GetPersonUseCase) {
    this.$getPersonUseCase = getPersonUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;

    const person = await this.$getPersonUseCase.execute({id, includes: []});

    return response.status(200).json(person);
  }
}

export const getPersonController = new GetPersonController(getPersonUseCase);

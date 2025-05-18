import {Request, Response} from 'express';
import {
  getPersonUseCase,
  GetPersonUseCase,
} from '@/domain/use-cases/person/get-person.use-case';
import {BaseController} from '../base.controller';

export class GetPersonController {
  constructor(private getPersonUseCase: GetPersonUseCase) {
    super();
  }

  async handle(request: Request, response: Response): Promise<Response> {
    try {
      const {id} = request.params;

      const person = await this.getPersonUseCase.execute({id, includes: []});

      return response.status(200).json(person);
    } catch (error) {
      return this.handleError(error as Error, response);
    }
  }
}

export const getPersonController = new GetPersonController(getPersonUseCase);

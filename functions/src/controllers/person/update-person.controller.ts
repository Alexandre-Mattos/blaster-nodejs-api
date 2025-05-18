import {Request, Response} from 'express';
import {
  updatePersonUseCase,
  UpdatePersonUseCase,
} from '@/domain/use-cases/person/update-person.use-case';
import {BaseController} from '../base.controller';
import {validateDTO} from '@/utils/validate.dto';
import {UpdatePersonDTO} from '@/dtos/person.dto';

export class UpdatePersonController {
  constructor(private updatePersonUseCase: UpdatePersonUseCase) {
    super();
  }

  async handle(request: Request, response: Response): Promise<Response> {
    try {
      const {id} = request.params;
      const data = validateDTO(UpdatePersonDTO, request.body);

      const person = await this.updatePersonUseCase.execute(id, data);

      return response.status(200).json({
        message: 'Pessoa atualizada com sucesso',
        person,
      });
    } catch (error) {
      return this.handleError(error as Error, response);
    }
  }
}

export const updatePersonController = new UpdatePersonController(
  updatePersonUseCase,
);

import {Request, Response} from 'express';
import {
  updatePersonUseCase,
  UpdatePersonUseCase,
} from '@/domain/use-cases/person/update-person.use-case';
import {validateDTO} from '@/utils/validate.dto';
import {UpdatePersonDTO} from '@/dtos/person.dto';

export class UpdatePersonController {
  private $updatePersonUseCase: UpdatePersonUseCase;

  constructor(updatePersonUseCase: UpdatePersonUseCase) {
    this.$updatePersonUseCase = updatePersonUseCase;
  }

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;
    const data = validateDTO(UpdatePersonDTO, request.body);

    const person = await this.$updatePersonUseCase.execute(id, data);

    return response.status(200).json({
      message: 'Pessoa atualizada com sucesso',
      person,
    });
  }
}

export const updatePersonController = new UpdatePersonController(
  updatePersonUseCase,
);

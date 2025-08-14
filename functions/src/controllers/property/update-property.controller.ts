import {Request, Response} from 'express';
import {
  UpdatePropertyUseCase,
  updatePropertyUseCase,
} from '@/domain/use-cases/property/update-property.use-case';
import {validateDTO} from '@/utils/validate.dto';
import {UpdatePropertyDTO} from '@/dtos/property.dto';

export class UpdatePropertyController {
  constructor(private updatePropertyUseCase: UpdatePropertyUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;
    const data = validateDTO(UpdatePropertyDTO, request.body);

    const property = await this.updatePropertyUseCase.execute(id, data);

    return response.status(200).json({
      message: 'Propriedade atualizada com sucesso',
      data: property,
    });
  }
}

export const updatePropertyController = new UpdatePropertyController(
  updatePropertyUseCase,
);

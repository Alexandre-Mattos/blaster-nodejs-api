import {Request, Response} from 'express';
import {
  deletePropertyImageUseCase,
  DeletePropertyImageUseCase,
} from '@/domain/use-cases/property/delete-property-image.use-case';
import '@/infra/types';

export class DeletePropertyImageController {
  constructor(private deletePropertyImageUseCase: DeletePropertyImageUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const {id: propertyId, imageId} = request.params;

    await this.deletePropertyImageUseCase.execute({
      imageId,
      propertyId,
    });

    return response.status(200).json({
      message: 'Imagem deletada com sucesso',
    });
  }
}

export const deletePropertyImageController = new DeletePropertyImageController(
  deletePropertyImageUseCase,
);

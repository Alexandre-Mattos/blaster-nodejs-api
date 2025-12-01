import {Request, Response} from 'express';
import {
  DeletePropertyUseCase,
  deletePropertyUseCase,
} from '@/domain/use-cases/property/delete-property.use-case';

export class DeletePropertyController {
  constructor(private deletePropertyUseCase: DeletePropertyUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const {id} = request.params;

    await this.deletePropertyUseCase.execute(id);

    return response.status(200).json({
      message: 'Propriedade excluída com sucesso',
    });
  }
}

export const deletePropertyController = new DeletePropertyController(
  deletePropertyUseCase,
);

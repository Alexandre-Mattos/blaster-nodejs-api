import {Request, Response} from 'express';
import {
  CreatePropertyUseCase,
  createPropertyUseCase,
} from '@/domain/use-cases/property/create-property.use-case';
import {validateDTO} from '@/utils/validate.dto';
import {CreatePropertyDTO} from '@/dtos/property.dto';

export class CreatePropertyController {
  constructor(private createPropertyUseCase: CreatePropertyUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    console.log('CreatePropertyController: Handle method called');
    console.log('CreatePropertyController: Request body:', request.body);

    const data = validateDTO(CreatePropertyDTO, request.body);
    console.log('CreatePropertyController: DTO validated successfully');

    const property = await this.createPropertyUseCase.execute(data);
    console.log('CreatePropertyController: Property created:', property.id);

    return response.status(201).json({
      message: 'Propriedade criada com sucesso',
      data: {
        id: property.id,
        name: property.name,
        propertyType: property.propertyType,
        rentalType: property.rentalType,
        companyId: property.companyId,
        isActive: property.isActive,
        createdAt: property.createdAt,
      },
    });
  }
}

export const createPropertyController = new CreatePropertyController(
  createPropertyUseCase,
);

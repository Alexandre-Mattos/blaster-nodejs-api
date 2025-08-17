import {Request, Response} from 'express';
import {GetPropertyImagesUseCase} from '@/domain/use-cases/property/get-property-images.use-case';
import {PropertyImageEntity} from '@/domain/entities/property/property-image.entity';

export class GetPropertyImagesController {
  constructor(private getPropertyImagesUseCase: GetPropertyImagesUseCase) {}

  async handle(request: Request, response: Response): Promise<Response> {
    const {id: propertyId} = request.params;

    const images = await this.getPropertyImagesUseCase.execute({propertyId});

    return response.status(200).json({
      data: images.map((image: PropertyImageEntity) => ({
        id: image.id,
        propertyId: image.propertyId,
        imageUrl: image.imageUrl,
        caption: image.caption,
        order: image.order,
        isMain: image.isMain,
        createdAt: image.createdAt,
        updatedAt: image.updatedAt,
      })),
      message: 'Imagens da propriedade recuperadas com sucesso',
    });
  }
}

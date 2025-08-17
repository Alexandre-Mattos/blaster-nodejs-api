import {IPropertyImageRepository} from '@/domain/repositories/property/property-image-repository.interface';
import {IStorageService} from '@/infra/services/storage/IStorageService';
import {ValidationError, NotFoundError} from '@/infra/base/errors';
import {propertyImagePrismaRepository} from '@/infra/repositories/property/prisma-property-image-repository';
import {firebaseStorageService} from '@/infra/services/storage/firebase-storage.service';

export interface DeletePropertyImageRequest {
  imageId: string;
  propertyId?: string; // Para validação adicional
}

export class DeletePropertyImageUseCase {
  constructor(
    private propertyImageRepository: IPropertyImageRepository,
    private storageService: IStorageService,
  ) {}

  async execute(request: DeletePropertyImageRequest): Promise<void> {
    const {imageId, propertyId} = request;

    const image = await this.propertyImageRepository.findById(imageId);
    if (!image) {
      throw new NotFoundError('Imagem não encontrada');
    }

    if (propertyId && image.propertyId !== propertyId) {
      throw new ValidationError(
        'Imagem não pertence à propriedade especificada',
      );
    }

    if (image.imageUrl) {
      await this.storageService.delete(image.imageUrl);
    }

    await this.propertyImageRepository.delete(imageId);

    if (image.isMain) {
      await this.setNextImageAsMain(image.propertyId, imageId);
    }
  }

  private async setNextImageAsMain(
    propertyId: string,
    excludeImageId: string,
  ): Promise<void> {
    const remainingImages =
      await this.propertyImageRepository.findByPropertyId(propertyId);

    const nextImages = remainingImages
      .filter(img => img.id !== excludeImageId)
      .sort((a, b) => a.order - b.order);

    if (nextImages.length > 0) {
      nextImages[0].update({
        isMain: true,
      });

      await this.propertyImageRepository.update(
        nextImages[0].id,
        nextImages[0],
      );
    }
  }
}

export const deletePropertyImageUseCase = new DeletePropertyImageUseCase(
  propertyImagePrismaRepository,
  firebaseStorageService,
);

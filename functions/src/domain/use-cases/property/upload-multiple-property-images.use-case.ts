import {PropertyImageEntity} from '@/domain/entities/property/property-image.entity';
import {IPropertyImageRepository} from '@/domain/repositories/property/property-image-repository.interface';
import {IPropertyRepository} from '@/domain/repositories/property/property-repository.interface';
import {IStorageService, IFile} from '@/infra/services/storage/IStorageService';
import {ValidationError} from '@/infra/base/errors';
import {propertyImagePrismaRepository} from '@/infra/repositories/property/prisma-property-image-repository';
import {propertyPrismaRepository} from '@/infra/repositories/property/prisma-property-repository';
import {firebaseStorageService} from '@/infra/services/storage/firebase-storage.service';

export interface UploadMultiplePropertyImagesRequest {
  propertyId: string;
  files: Array<
    IFile & {
      caption?: string;
      order?: number;
      isMain?: boolean;
    }
  >;
}

export class UploadMultiplePropertyImagesUseCase {
  constructor(
    private propertyImageRepository: IPropertyImageRepository,
    private propertyRepository: IPropertyRepository,
    private storageService: IStorageService,
  ) {}

  async execute(
    request: UploadMultiplePropertyImagesRequest,
  ): Promise<PropertyImageEntity[]> {
    const {propertyId, files} = request;

    const property = await this.propertyRepository.findById(propertyId);

    if (!property) {
      throw new ValidationError('Propriedade não encontrada');
    }

    if (files.length === 0) {
      throw new ValidationError('Pelo menos uma imagem deve ser enviada');
    }

    if (files.length > 10) {
      throw new ValidationError('Máximo de 10 imagens por vez');
    }

    for (const file of files) {
      if (!this.isValidImageType(file.mimeType)) {
        throw new ValidationError(
          'Tipo de arquivo inválido. Apenas imagens são permitidas.',
        );
      }
    }

    const hasMainImage = files.some(file => file.isMain);
    if (hasMainImage) {
      await this.unsetMainImages(propertyId);
    }

    const uploadResults = await Promise.all(
      files.map(async (file, index) => {
        const propertyImage = new PropertyImageEntity({
          propertyId,
          caption: file.caption,
          order: file.order ?? index,
          isMain: file.isMain ?? false,
          imageUrl: null,
          publicUrl: null,
        });

        const uploadPath = PropertyImageEntity.storagePath(
          propertyId,
          propertyImage.id,
        );

        const uploadResult = await this.storageService.upload(
          uploadPath,
          file,
          {
            isPublic: true,
          },
        );

        propertyImage.update({
          imageUrl: uploadPath,
          publicUrl: uploadResult.publicUrl,
        });

        return await this.propertyImageRepository.create(propertyImage);
      }),
    );

    return uploadResults.sort((a, b) => a.order - b.order);
  }

  private isValidImageType(mimeType: string): boolean {
    const validTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'image/webp',
      'image/bmp',
    ];
    return validTypes.includes(mimeType.toLowerCase());
  }

  private async unsetMainImages(propertyId: string): Promise<void> {
    const images =
      await this.propertyImageRepository.findByPropertyId(propertyId);
    const updatePromises = images
      .filter(img => img.isMain)
      .map(img => {
        img.update({isMain: false});
        return this.propertyImageRepository.update(img.id, img);
      });

    await Promise.all(updatePromises);
  }
}
export const uploadMultiplePropertyImagesUseCase =
  new UploadMultiplePropertyImagesUseCase(
    propertyImagePrismaRepository,
    propertyPrismaRepository,
    firebaseStorageService,
  );

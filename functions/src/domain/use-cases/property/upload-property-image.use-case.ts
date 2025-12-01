import {PropertyImageEntity} from '@/domain/entities/property/property-image.entity';
import {IPropertyImageRepository} from '@/domain/repositories/property/property-image-repository.interface';
import {IPropertyRepository} from '@/domain/repositories/property/property-repository.interface';
import {IStorageService, IFile} from '@/infra/services/storage/IStorageService';
import {ValidationError} from '@/infra/base/errors';
import {propertyImagePrismaRepository} from '@/infra/repositories/property/prisma-property-image-repository';
import {propertyPrismaRepository} from '@/infra/repositories/property/prisma-property-repository';
import {firebaseStorageService} from '@/infra/services/storage/firebase-storage.service';

export interface UploadPropertyImageRequest {
  propertyId: string;
  file: IFile;
  caption?: string;
  order?: number;
  isMain?: boolean;
}

export class UploadPropertyImageUseCase {
  constructor(
    private propertyImageRepository: IPropertyImageRepository,
    private propertyRepository: IPropertyRepository,
    private storageService: IStorageService,
  ) {}

  async execute(
    request: UploadPropertyImageRequest,
  ): Promise<PropertyImageEntity> {
    const {propertyId, file, caption, order = 0, isMain = false} = request;

    const property = await this.propertyRepository.findById(propertyId);

    if (!property) {
      throw new ValidationError('Propriedade não encontrada');
    }

    if (!this.isValidImageType(file.mimeType)) {
      throw new ValidationError(
        'Tipo de arquivo inválido. Apenas imagens são permitidas.',
      );
    }

    const propertyImage = new PropertyImageEntity({
      propertyId,
      caption,
      order,
      isMain,
      imageUrl: null,
      publicUrl: null,
    });

    const uploadPath = PropertyImageEntity.storagePath(
      propertyId,
      propertyImage.id,
    );

    const uploadResult = await this.storageService.upload(uploadPath, file, {
      isPublic: true,
    });

    if (isMain) {
      await this.unsetMainImages(propertyId);
    }

    propertyImage.update({
      imageUrl: uploadPath,
      publicUrl: uploadResult.publicUrl,
    });

    return await this.propertyImageRepository.create(propertyImage);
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

export const uploadPropertyImageUseCase = new UploadPropertyImageUseCase(
  propertyImagePrismaRepository,
  propertyPrismaRepository,
  firebaseStorageService,
);

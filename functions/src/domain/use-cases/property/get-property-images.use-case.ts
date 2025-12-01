import {PropertyImageEntity} from '@/domain/entities/property/property-image.entity';
import {IPropertyImageRepository} from '@/domain/repositories/property/property-image-repository.interface';
import {propertyImagePrismaRepository} from '@/infra/repositories/property/prisma-property-image-repository';

export interface GetPropertyImagesRequest {
  propertyId: string;
}

export class GetPropertyImagesUseCase {
  constructor(private propertyImageRepository: IPropertyImageRepository) {}

  async execute(
    request: GetPropertyImagesRequest,
  ): Promise<PropertyImageEntity[]> {
    const {propertyId} = request;

    return await this.propertyImageRepository.findByPropertyId(propertyId);
  }
}

export const getPropertyImagesUseCase = new GetPropertyImagesUseCase(
  propertyImagePrismaRepository,
);

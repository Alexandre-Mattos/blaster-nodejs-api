import {PropertyEntity} from '@/domain/entities/property/property.entity';
import {IPropertyRepository} from '@/domain/repositories/property/property-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {propertyPrismaRepository} from '@/infra/repositories/property/prisma-property-repository';

interface IGetPropertyRequest {
  id: string;
  includes?: string[];
}

export class GetPropertyUseCase {
  constructor(private propertyRepository: IPropertyRepository) {}

  async execute(request: IGetPropertyRequest): Promise<PropertyEntity> {
    const property = await this.propertyRepository.findById(
      request.id,
      request.includes,
    );

    if (!property) {
      throw new ValidationError('Propriedade não encontrada');
    }

    return property;
  }
}

export const getPropertyUseCase = new GetPropertyUseCase(
  propertyPrismaRepository,
);

import {PropertyEntity} from '@/domain/entities/property/property.entity';
import {
  IPropertyFilter,
  IPropertyRepository,
} from '@/domain/repositories/property/property-repository.interface';
import {propertyPrismaRepository} from '@/infra/repositories/property/prisma-property-repository';

interface IListPropertiesRequest {
  filters?: IPropertyFilter;
  includes?: string[];
}

export class ListPropertiesUseCase {
  constructor(private propertyRepository: IPropertyRepository) {}

  async execute(
    request: IListPropertiesRequest = {},
  ): Promise<PropertyEntity[]> {
    return this.propertyRepository.findAll(request.filters, request.includes);
  }
}

export const listPropertiesUseCase = new ListPropertiesUseCase(
  propertyPrismaRepository,
);

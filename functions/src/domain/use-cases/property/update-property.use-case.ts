import {PropertyEntity} from '@/domain/entities/property/property.entity';
import {IPropertyRepository} from '@/domain/repositories/property/property-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {UpdatePropertyInput} from '@/dtos/property.dto';
import {propertyPrismaRepository} from '@/infra/repositories/property/prisma-property-repository';

export class UpdatePropertyUseCase {
  constructor(private propertyRepository: IPropertyRepository) {}

  async execute(
    id: string,
    data: UpdatePropertyInput,
  ): Promise<PropertyEntity> {
    const property = await this.propertyRepository.findById(id);

    if (!property) {
      throw new ValidationError('Propriedade não encontrada');
    }

    const dailyRate = data.dailyRate ?? property.dailyRate;
    const monthlyRate = data.monthlyRate ?? property.monthlyRate;

    if (!dailyRate && !monthlyRate) {
      throw new ValidationError(
        'Pelo menos uma taxa (diária ou mensal) deve ser definida',
      );
    }

    property.update(data);

    await this.propertyRepository.update(id, property);

    return property;
  }
}

export const updatePropertyUseCase = new UpdatePropertyUseCase(
  propertyPrismaRepository,
);

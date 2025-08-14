import {IPropertyRepository} from '@/domain/repositories/property/property-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {propertyPrismaRepository} from '@/infra/repositories/property/prisma-property-repository';

export class DeletePropertyUseCase {
  constructor(private propertyRepository: IPropertyRepository) {}

  async execute(id: string): Promise<boolean> {
    const property = await this.propertyRepository.findById(id);

    if (!property) {
      throw new ValidationError('Propriedade não encontrada');
    }

    return this.propertyRepository.delete(id);
  }
}

export const deletePropertyUseCase = new DeletePropertyUseCase(
  propertyPrismaRepository,
);

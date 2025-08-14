import {PropertyEntity} from '@/domain/entities/property/property.entity';
import {IPropertyRepository} from '@/domain/repositories/property/property-repository.interface';
import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {CreatePropertyInput} from '@/dtos/property.dto';
import {propertyPrismaRepository} from '@/infra/repositories/property/prisma-property-repository';
import {companyPrismaRepository} from '@/infra/repositories/company/prisma-company-repository';

export class CreatePropertyUseCase {
  constructor(
    private propertyRepository: IPropertyRepository,
    private companyRepository: ICompanyRepository,
  ) {}

  async execute(data: CreatePropertyInput): Promise<PropertyEntity> {
    const company = await this.companyRepository.findById(data.companyId);
    if (!company) {
      throw new Error('Empresa não encontrada');
    }

    if (!data.dailyRate && !data.monthlyRate) {
      throw new ValidationError(
        'Pelo menos uma taxa (diária ou mensal) deve ser definida',
      );
    }

    const property = new PropertyEntity({
      ...data,
      isActive: data.isActive ?? true,
    });

    await this.propertyRepository.create(property);

    return property;
  }
}

export const createPropertyUseCase = new CreatePropertyUseCase(
  propertyPrismaRepository,
  companyPrismaRepository,
);

import {CompanyAmenityEntity} from '@/domain/entities/company-amenity/company-amenity.entity';

export interface ICompanyAmenityRepository {
  create(amenity: CompanyAmenityEntity): Promise<CompanyAmenityEntity>;
  findById(id: string): Promise<CompanyAmenityEntity | null>;
  findByCompanyId(
    companyId: string,
    includeInactive?: boolean,
  ): Promise<CompanyAmenityEntity[]>;
  findByCategory(
    companyId: string,
    category: string,
  ): Promise<CompanyAmenityEntity[]>;
  update(
    id: string,
    data: Partial<CompanyAmenityEntity>,
  ): Promise<CompanyAmenityEntity>;
  delete(id: string): Promise<void>;
  softDelete(id: string): Promise<void>;
  exists(companyId: string, name: string, excludeId?: string): Promise<boolean>;
}

import {CompanyEntity} from '@/domain/entities/company/company.entity';

export interface ICompanyFilter {
  id?: string | string[];
  corporateName?: string;
  fantasyName?: string;
  document?: string;
  isActive?: boolean;
  isMainCompany?: boolean;
  parentId?: string;
}

export interface ICompanyRepository {
  findById(id: string, includes?: string[]): Promise<CompanyEntity | null>;
  findByDocument(document: string): Promise<CompanyEntity | null>;
  findAll(
    filters?: ICompanyFilter,
    includes?: string[],
  ): Promise<CompanyEntity[]>;
  create(company: CompanyEntity): Promise<boolean>;
  update(id: string, company: CompanyEntity): Promise<boolean>;
  delete(id: string): Promise<boolean>;
  restore(id: string): Promise<boolean>;
  findSubsidiaries(
    companyId: string,
    includes?: string[],
  ): Promise<CompanyEntity[]>;
  addSubsidiary(parentId: string, subsidiaryId: string): Promise<boolean>;
  removeSubsidiary(parentId: string, subsidiaryId: string): Promise<boolean>;
}

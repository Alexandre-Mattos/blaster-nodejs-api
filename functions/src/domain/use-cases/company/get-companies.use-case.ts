import {CompanyEntity} from '@/domain/entities/company/company.entity';
import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';

interface IGetCompaniesRequest {
  id?: string | string[];
  corporateName?: string;
  fantasyName?: string;
  document?: string;
  isActive?: boolean;
  includes?: string[];
}

export class GetCompaniesUseCase {
  private $companyRepository: ICompanyRepository;

  constructor(companyRepository: ICompanyRepository) {
    this.$companyRepository = companyRepository;
  }

  async execute(request: IGetCompaniesRequest = {}): Promise<CompanyEntity[]> {
    return this.$companyRepository.findAll(request);
  }
}

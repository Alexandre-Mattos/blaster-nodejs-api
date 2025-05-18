import {ICompanyRepository} from '@/domain/repositories/company/company-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';

export class RestoreCompanyUseCase {
  private $companyRepository: ICompanyRepository;

  constructor(companyRepository: ICompanyRepository) {
    this.$companyRepository = companyRepository;
  }

  async execute(id: string): Promise<boolean> {
    const company = await this.$companyRepository.findById(id);

    if (!company) {
      throw new ValidationError('Empresa não encontrada');
    }

    return this.$companyRepository.restore(id);
  }
}

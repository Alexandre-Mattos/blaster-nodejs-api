import {randomUUID} from 'crypto';
import {AddressEntity} from '@/domain/entities/person/address.entity';
import {IAddressRepository} from '@/domain/repositories/person/address-repository.interface';
import {IPersonRepository} from '@/domain/repositories/person/person-repository.interface';
import {ValidationError} from '@/infra/base/errors/base.error';
import {addressPrismaRepository} from '@/infra/repositories/person/prisma-address-repository';
import {personPrismaRepository} from '@/infra/repositories/person/prisma-person-repository';
import {CreateAddressInput} from '@/dtos/address.dto';

export class CreateAddressUseCase {
  private $addressRepository: IAddressRepository;
  private $personRepository: IPersonRepository;

  constructor(
    addressRepository: IAddressRepository,
    personRepository: IPersonRepository,
  ) {
    this.$addressRepository = addressRepository;
    this.$personRepository = personRepository;
  }

  async execute(request: CreateAddressInput): Promise<AddressEntity> {
    const person = await this.$personRepository.findById(request.personId);

    if (!person) {
      throw new ValidationError('Pessoa não encontrada');
    }

    if (request.isMain) {
      await this.$addressRepository.unsetMainByPerson(request.personId);
    }

    const address = new AddressEntity({
      personId: request.personId,
      street: request.street,
      number: request.number,
      complement: request.complement,
      neighborhood: request.neighborhood,
      city: request.city,
      state: request.state,
      country: request.country,
      zipCode: request.zipCode,
      isMain: request.isMain,
    });

    const created = await this.$addressRepository.create(address);

    if (!created) {
      throw new ValidationError('Erro ao criar endereço');
    }

    return address;
  }
}

export const createAddressUseCase = new CreateAddressUseCase(
  addressPrismaRepository,
  personPrismaRepository,
);

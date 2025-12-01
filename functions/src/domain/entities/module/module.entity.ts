import {
  SoftDeletableEntity,
  ISoftDeletableEntityProps,
} from '@/domain/entities/base/soft-deletable.entity';

export interface IModuleProps {
  name: string;
  description?: string;
}

export class ModuleEntity extends SoftDeletableEntity<IModuleProps> {
  name: string;
  description?: string;

  constructor(props: IModuleProps, base?: ISoftDeletableEntityProps) {
    super(props, base);
    this.name = props.name;
    this.description = props.description;
  }

  public static create(properties: IModuleProps): ModuleEntity {
    return new ModuleEntity(properties);
  }
}

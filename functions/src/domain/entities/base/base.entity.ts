import {randomUUID} from 'node:crypto';

type IOmittedProperties = 'id' | 'createdAt' | 'updatedAt';

export interface IBaseEntityProps {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export abstract class BaseEntity<Properties = unknown> {
  id: string;
  createdAt: Date;
  updatedAt: Date;

  constructor(properties: Properties, base?: IBaseEntityProps) {
    if (properties) {
      Object.assign(this, properties);
    }

    if (base) {
      this.id = base.id;
      this.createdAt = base.createdAt;
      this.updatedAt = base.updatedAt;

      return;
    }

    this.id = randomUUID();
    this.createdAt = this.updatedAt = new Date();
  }

  public update(props: Partial<Omit<this, IOmittedProperties>>) {
    Object.assign(this, props);

    this.updatedAt = new Date();
  }
}

import {BaseEntity, type IBaseEntityProps} from './base.entity';

export type ISoftDeletableEntityProps = IBaseEntityProps & {
  deletedAt: Date | null;
};

export abstract class SoftDeletableEntity<
  Properties = null,
> extends BaseEntity<Properties> {
  deletedAt: Date | null = null;

  constructor(properties: Properties, base?: ISoftDeletableEntityProps) {
    super(properties, base);

    if (base) {
      this.deletedAt = base.deletedAt;
    }
  }

  delete(): void {
    this.deletedAt = new Date();
    this.updatedAt = new Date();
  }

  restore(): void {
    this.deletedAt = null;
    this.updatedAt = new Date();
  }

  isDeleted(): boolean {
    return !!this.deletedAt;
  }
}

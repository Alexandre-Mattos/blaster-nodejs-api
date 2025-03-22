import {
  type ISoftDeletableEntityProps,
  SoftDeletableEntity,
} from '../base/soft-deletable.entity';

export interface UserProps {
  email: string;
}

export class UserEntity extends SoftDeletableEntity<UserProps> {
  email: string;

  constructor(props: UserProps & Partial<ISoftDeletableEntityProps>) {
    super(props);

    this.email = props.email;
  }
}

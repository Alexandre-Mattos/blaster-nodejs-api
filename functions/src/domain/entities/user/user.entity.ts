import { type ISoftDeletableEntityProps, SoftDeletableEntity } from '../base/soft-deletable.entity'

export interface UserProps {
  name: string
  email: string
}

export class User extends SoftDeletableEntity<UserProps> {
  name: string
  email: string
  username: string

  constructor(props: UserProps & Partial<ISoftDeletableEntityProps>) {
    super(props)

    this.name = props.name
    this.email = props.email
  }
}

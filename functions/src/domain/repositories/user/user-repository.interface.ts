import { type User } from '@/domain/entities/user/user.entity'

export interface IUserFilter {
  id?: string | string[]
  email?: string | string[]

}

export interface IUserRepository {
  findById: (id: string) => Promise<User | null>
  findAll: (filters?: User) => Promise<User[]>
  create: (user: User) => Promise<User>
  update: (id: string, user: User) => Promise<User | null>
  delete: (id: string) => Promise<boolean>
}

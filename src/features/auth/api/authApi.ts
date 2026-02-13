import type { LoginCredentials, RegisterCredentials, User } from '../../../shared/types/models'
import { loginLocalUser, registerLocalUser } from '../../../shared/storage/localStorage'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const authApi = {
  async login(credentials: LoginCredentials): Promise<User> {
    await wait(600)
    return loginLocalUser(credentials)
  },
  async register(payload: RegisterCredentials): Promise<User> {
    await wait(600)
    return registerLocalUser(payload)
  },
}

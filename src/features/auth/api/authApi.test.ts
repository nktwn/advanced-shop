import { afterEach, describe, expect, it, vi } from 'vitest'
import { authApi } from './authApi'

afterEach(() => {
  vi.useRealTimers()
})

describe('authApi', () => {
  it('logs in demo user from local storage', async () => {
    vi.useFakeTimers()
    const promise = authApi.login({ email: 'nurkhat@example.com', password: '12345678' })
    await vi.runAllTimersAsync()

    await expect(promise).resolves.toMatchObject({
      email: 'nurkhat@example.com',
      name: 'Nurkhat Brat',
    })
  })

  it('registers and then allows login for new user', async () => {
    vi.useFakeTimers()

    const registerPromise = authApi.register({
      name: 'Nina',
      email: 'nina@shop.dev',
      password: 'StrongPass1',
    })
    await vi.runAllTimersAsync()
    await expect(registerPromise).resolves.toMatchObject({ email: 'nina@shop.dev' })

    const loginPromise = authApi.login({ email: 'nina@shop.dev', password: 'StrongPass1' })
    await vi.runAllTimersAsync()
    await expect(loginPromise).resolves.toMatchObject({ name: 'Nina' })
  })
})

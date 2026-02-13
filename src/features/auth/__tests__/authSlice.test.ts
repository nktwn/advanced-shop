import { configureStore } from '@reduxjs/toolkit'
import { describe, expect, it, vi } from 'vitest'
import { authReducer, loginThunk, logout, registerThunk } from '../authSlice'
import { authApi } from '../api/authApi'

vi.mock('../api/authApi', () => ({
  authApi: {
    login: vi.fn(),
    register: vi.fn(),
  },
}))

describe('authSlice', () => {
  it('authenticates user on successful login thunk', async () => {
    vi.mocked(authApi.login).mockResolvedValue({
      id: 'u-1',
      name: 'Nurkhat Brat',
      email: 'nurkhat@example.com',
    })

    const store = configureStore({ reducer: { auth: authReducer } })
    await store.dispatch(loginThunk({ email: 'nurkhat@example.com', password: '12345678' }))

    const state = store.getState().auth
    expect(state.isAuthenticated).toBe(true)
    expect(state.user?.email).toBe('nurkhat@example.com')
  })

  it('stores error on failed login thunk', async () => {
    vi.mocked(authApi.login).mockRejectedValue(new Error('Invalid credentials'))

    const store = configureStore({ reducer: { auth: authReducer } })
    await store.dispatch(loginThunk({ email: 'bad@shop.dev', password: 'x' }))

    const state = store.getState().auth
    expect(state.isAuthenticated).toBe(false)
    expect(state.error).toBe('Invalid credentials')
  })

  it('uses fallback message when login throws non-error', async () => {
    vi.mocked(authApi.login).mockRejectedValue('boom')

    const store = configureStore({ reducer: { auth: authReducer } })
    await store.dispatch(loginThunk({ email: 'bad@shop.dev', password: 'x' }))

    expect(store.getState().auth.error).toBe('Login failed')
  })

  it('registers user on successful register thunk', async () => {
    vi.mocked(authApi.register).mockResolvedValue({
      id: 'u-2',
      name: 'Nurkhat',
      email: 'nurkhat@shop.dev',
    })

    const store = configureStore({ reducer: { auth: authReducer } })
    await store.dispatch(registerThunk({ name: 'Nurkhat', email: 'nurkhat@shop.dev', password: 'Pass1234' }))

    const state = store.getState().auth
    expect(state.isAuthenticated).toBe(true)
    expect(state.user?.name).toBe('Nurkhat')
  })

  it('uses fallback message when register throws non-error', async () => {
    vi.mocked(authApi.register).mockRejectedValue('oops')

    const store = configureStore({ reducer: { auth: authReducer } })
    await store.dispatch(registerThunk({ name: 'Bad', email: 'bad@shop.dev', password: 'Pass1234' }))

    expect(store.getState().auth.error).toBe('Registration failed')
  })

  it('clears auth state and session on logout action', async () => {
    window.localStorage.setItem(
      'advanced-shop.session',
      JSON.stringify({ id: 'u-1', name: 'Nurkhat Brat', email: 'nurkhat@example.com' }),
    )

    const store = configureStore({
      reducer: { auth: authReducer },
      preloadedState: {
        auth: {
          user: { id: 'u-1', name: 'Nurkhat Brat', email: 'nurkhat@example.com' },
          isAuthenticated: true,
          status: 'idle' as const,
          error: null,
        },
      },
    })

    store.dispatch(logout())

    expect(store.getState().auth.user).toBeNull()
    expect(store.getState().auth.isAuthenticated).toBe(false)
    expect(window.localStorage.getItem('advanced-shop.session')).toBeNull()
  })
})

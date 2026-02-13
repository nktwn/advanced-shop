import { describe, expect, it } from 'vitest'
import {
  addStoredOrder,
  clearAuthSession,
  getAuthSession,
  getStoredCartItems,
  getStoredOrders,
  getStoredUsers,
  isEmailTaken,
  loginLocalUser,
  registerLocalUser,
  saveAuthSession,
  saveStoredCartItems,
} from './localStorage'

describe('localStorage helpers', () => {
  it('initializes with demo user and logs in case-insensitively', () => {
    const users = getStoredUsers()
    expect(users.length).toBeGreaterThan(0)
    const seededUser = users[0]

    const loginUser = loginLocalUser({
      email: seededUser.email.toUpperCase(),
      password: seededUser.password,
    })
    expect(loginUser.email).toBe(seededUser.email)
  })

  it('registers user, trims/normalizes email and blocks duplicates', () => {
    const newUser = registerLocalUser({
      name: '  John Doe  ',
      email: '  JOHN@SHOP.DEV ',
      password: 'StrongPass1',
    })

    expect(newUser.name).toBe('John Doe')
    expect(newUser.email).toBe('john@shop.dev')
    expect(isEmailTaken('john@shop.dev')).toBe(true)

    expect(() =>
      registerLocalUser({
        name: 'Dup',
        email: 'john@shop.dev',
        password: 'StrongPass1',
      }),
    ).toThrow('User with this email already exists')
  })

  it('throws for invalid login credentials', () => {
    expect(() => loginLocalUser({ email: 'missing@shop.dev', password: 'x' })).toThrow(
      'Invalid credentials',
    )
  })

  it('persists and clears auth session', () => {
    saveAuthSession({ id: 'u-99', name: 'Kate', email: 'kate@shop.dev' })
    expect(getAuthSession()).toMatchObject({ email: 'kate@shop.dev' })

    clearAuthSession()
    expect(getAuthSession()).toBeNull()
  })

  it('persists cart and orders', () => {
    saveStoredCartItems([
      { productId: 'p-1', quantity: 2 },
      { productId: 'p-2', quantity: 1 },
    ])

    expect(getStoredCartItems()).toHaveLength(2)

    addStoredOrder({
      id: 'o-1',
      userId: 'u-1',
      createdAt: new Date().toISOString(),
      total: 120,
      items: [{ productId: 'p-1', quantity: 1 }],
      shipping: {
        fullName: 'User',
        phone: '+77010000000',
        address: 'Street',
        city: 'Astana',
        zipCode: '010000',
      },
    })

    expect(getStoredOrders()).toHaveLength(1)
    expect(getStoredOrders()[0].id).toBe('o-1')
  })

  it('falls back when stored JSON is invalid', () => {
    window.localStorage.setItem('advanced-shop.cart', 'not-json')
    expect(getStoredCartItems()).toEqual([])
  })
})

import type {
  CartItem,
  LoginCredentials,
  OrderRecord,
  RegisterCredentials,
  User,
} from '../types/models'

interface StoredUser extends User {
  password: string
}

const STORAGE_KEYS = {
  users: 'advanced-shop.users',
  session: 'advanced-shop.session',
  cart: 'advanced-shop.cart',
  orders: 'advanced-shop.orders',
} as const

const demoStoredUser: StoredUser = {
  id: 'u-1',
  name: 'Nurkhat Brat',
  email: 'nurkhat@example.com',
  password: '12345678',
}

const isBrowser = () => typeof window !== 'undefined' && Boolean(window.localStorage)

const readJSON = <T,>(key: string, fallback: T): T => {
  if (!isBrowser()) return fallback
  const raw = window.localStorage.getItem(key)
  if (!raw) return fallback

  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

const writeJSON = <T,>(key: string, value: T) => {
  if (!isBrowser()) return
  window.localStorage.setItem(key, JSON.stringify(value))
}

export const getStoredUsers = (): StoredUser[] => {
  const users = readJSON<StoredUser[]>(STORAGE_KEYS.users, [])
  const hasDemoUser = users.some((user) => user.email.toLowerCase() === demoStoredUser.email)

  if (!hasDemoUser) {
    const merged = [demoStoredUser, ...users]
    writeJSON(STORAGE_KEYS.users, merged)
    return merged
  }

  return users
}

const saveStoredUsers = (users: StoredUser[]) => {
  writeJSON(STORAGE_KEYS.users, users)
}

const toPublicUser = (user: StoredUser): User => ({
  id: user.id,
  name: user.name,
  email: user.email,
})

export const loginLocalUser = (credentials: LoginCredentials): User => {
  const users = getStoredUsers()
  const user = users.find((entry) => entry.email.toLowerCase() === credentials.email.toLowerCase())

  if (!user || user.password !== credentials.password) {
    throw new Error('Invalid credentials')
  }

  return toPublicUser(user)
}

export const registerLocalUser = (payload: RegisterCredentials): User => {
  const users = getStoredUsers()
  const normalizedEmail = payload.email.trim().toLowerCase()

  const userExists = users.some((user) => user.email.toLowerCase() === normalizedEmail)
  if (userExists) {
    throw new Error('User with this email already exists')
  }

  const newUser: StoredUser = {
    id: `u-${Date.now()}`,
    name: payload.name.trim(),
    email: normalizedEmail,
    password: payload.password,
  }

  saveStoredUsers([newUser, ...users])
  return toPublicUser(newUser)
}

export const getAuthSession = (): User | null => readJSON<User | null>(STORAGE_KEYS.session, null)

export const saveAuthSession = (user: User) => {
  writeJSON(STORAGE_KEYS.session, user)
}

export const clearAuthSession = () => {
  if (!isBrowser()) return
  window.localStorage.removeItem(STORAGE_KEYS.session)
}

export const getStoredCartItems = (): CartItem[] => readJSON<CartItem[]>(STORAGE_KEYS.cart, [])

export const saveStoredCartItems = (items: CartItem[]) => {
  writeJSON(STORAGE_KEYS.cart, items)
}

export const isEmailTaken = (email: string): boolean => {
  const users = getStoredUsers()
  return users.some((user) => user.email.toLowerCase() === email.trim().toLowerCase())
}

export const getStoredOrders = (): OrderRecord[] =>
  readJSON<OrderRecord[]>(STORAGE_KEYS.orders, [])

export const addStoredOrder = (order: OrderRecord) => {
  const orders = getStoredOrders()
  writeJSON(STORAGE_KEYS.orders, [order, ...orders])
}

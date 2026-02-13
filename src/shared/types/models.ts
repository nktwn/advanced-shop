export interface Product {
  id: string
  title: string
  description: string
  price: number
  category: string
  image: string
  rating: number
  stock: number
}

export interface CartItem {
  productId: string
  quantity: number
}

export interface User {
  id: string
  name: string
  email: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials {
  name: string
  email: string
  password: string
}

export interface CheckoutDraft {
  fullName: string
  phone: string
  address: string
  city: string
  zipCode: string
  promoCode: string
}

export interface OrderRecord {
  id: string
  userId: string
  createdAt: string
  total: number
  items: CartItem[]
  shipping: {
    fullName: string
    phone: string
    address: string
    city: string
    zipCode: string
  }
}

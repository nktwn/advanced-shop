import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { CartItem } from '../../shared/types/models'
import { getStoredCartItems } from '../../shared/storage/localStorage'

interface CartState {
  items: CartItem[]
}

const initialState: CartState = {
  items: getStoredCartItems(),
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<{ productId: string }>) {
      const existingItem = state.items.find((item) => item.productId === action.payload.productId)
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({ productId: action.payload.productId, quantity: 1 })
      }
    },
    removeFromCart(state, action: PayloadAction<{ productId: string }>) {
      state.items = state.items.filter((item) => item.productId !== action.payload.productId)
    },
    updateQuantity(state, action: PayloadAction<{ productId: string; quantity: number }>) {
      const item = state.items.find((cartItem) => cartItem.productId === action.payload.productId)
      if (!item) return
      item.quantity = Math.max(1, action.payload.quantity)
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const { addToCart, clearCart, removeFromCart, updateQuantity } = cartSlice.actions
export const cartReducer = cartSlice.reducer

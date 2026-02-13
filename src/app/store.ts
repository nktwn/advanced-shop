import { configureStore } from '@reduxjs/toolkit'
import { authReducer } from '../features/auth/authSlice'
import { productsReducer } from '../features/products/productsSlice'
import { cartReducer } from '../features/cart/cartSlice'
import { saveStoredCartItems } from '../shared/storage/localStorage'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    cart: cartReducer,
  },
})

store.subscribe(() => {
  saveStoredCartItems(store.getState().cart.items)
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

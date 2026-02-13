import { describe, expect, it } from 'vitest'
import { addToCart, cartReducer, clearCart, removeFromCart, updateQuantity } from '../cartSlice'

describe('cartSlice', () => {
  it('adds products and increments quantity for existing item', () => {
    let state = cartReducer(undefined, addToCart({ productId: 'p-1' }))
    state = cartReducer(state, addToCart({ productId: 'p-1' }))

    expect(state.items).toEqual([{ productId: 'p-1', quantity: 2 }])
  })

  it('keeps quantity at least one and removes product', () => {
    let state = cartReducer(undefined, addToCart({ productId: 'p-2' }))
    state = cartReducer(state, updateQuantity({ productId: 'p-2', quantity: 0 }))
    expect(state.items[0].quantity).toBe(1)

    state = cartReducer(state, removeFromCart({ productId: 'p-2' }))
    expect(state.items).toHaveLength(0)
  })

  it('clears full cart', () => {
    let state = cartReducer(undefined, addToCart({ productId: 'p-2' }))
    state = cartReducer(state, addToCart({ productId: 'p-3' }))
    state = cartReducer(state, clearCart())
    expect(state.items).toEqual([])
  })
})

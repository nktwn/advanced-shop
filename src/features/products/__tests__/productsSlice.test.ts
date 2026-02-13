import { configureStore } from '@reduxjs/toolkit'
import { describe, expect, it, vi } from 'vitest'
import { productsApi } from '../api/productsApi'
import { fetchProductByIdThunk, fetchProductsThunk, productsReducer } from '../productsSlice'

vi.mock('../api/productsApi', () => ({
  productsApi: {
    fetchProducts: vi.fn(),
    fetchProductById: vi.fn(),
  },
}))

describe('productsSlice', () => {
  it('stores products from fetchProductsThunk', async () => {
    vi.mocked(productsApi.fetchProducts).mockResolvedValue([
      {
        id: 'p-1',
        title: 'X',
        description: 'Y',
        price: 1,
        category: 'cat',
        image: 'img',
        rating: 5,
        stock: 1,
      },
    ])

    const store = configureStore({ reducer: { products: productsReducer } })
    await store.dispatch(fetchProductsThunk())

    expect(store.getState().products.items).toHaveLength(1)
  })

  it('stores selected product from fetchProductByIdThunk', async () => {
    vi.mocked(productsApi.fetchProductById).mockResolvedValue({
      id: 'p-2',
      title: 'Item',
      description: 'Desc',
      price: 2,
      category: 'cat',
      image: 'img',
      rating: 4,
      stock: 3,
    })

    const store = configureStore({ reducer: { products: productsReducer } })
    await store.dispatch(fetchProductByIdThunk('p-2'))

    expect(store.getState().products.selected?.id).toBe('p-2')
  })

  it('sets failed status when fetchProductsThunk is rejected', async () => {
    vi.mocked(productsApi.fetchProducts).mockRejectedValue(new Error('Network down'))

    const store = configureStore({ reducer: { products: productsReducer } })
    await store.dispatch(fetchProductsThunk())

    const state = store.getState().products
    expect(state.status).toBe('failed')
  })

  it('returns reject payload when fetchProductByIdThunk fails', async () => {
    vi.mocked(productsApi.fetchProductById).mockRejectedValue(new Error('Missing'))

    const store = configureStore({ reducer: { products: productsReducer } })
    const result = await store.dispatch(fetchProductByIdThunk('missing'))

    expect(result.type).toContain('rejected')
    expect(result.payload).toBe('Missing')
  })
})

import { describe, expect, it } from 'vitest'
import { productsApi } from '../productsApi'

describe('productsApi', () => {
  it('returns full product list', async () => {
    const products = await productsApi.fetchProducts()
    expect(products.length).toBeGreaterThan(4)
  })

  it('throws on unknown product id', async () => {
    await expect(productsApi.fetchProductById('missing')).rejects.toThrow('Product not found')
  })
})

import { mockProducts } from '../../../data/mockDb'
import type { Product } from '../../../shared/types/models'

const simulateNetwork = async <T,>(payload: T, ms = 500): Promise<T> =>
  new Promise((resolve) => {
    setTimeout(() => resolve(payload), ms)
  })

export const productsApi = {
  async fetchProducts(): Promise<Product[]> {
    return simulateNetwork(mockProducts)
  },
  async fetchProductById(id: string): Promise<Product> {
    const product = mockProducts.find((item) => item.id === id)
    if (!product) {
      throw new Error('Product not found')
    }
    return simulateNetwork(product)
  },
}

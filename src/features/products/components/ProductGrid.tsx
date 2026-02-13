import type { Product } from '../../../shared/types/models'
import { ProductCard } from './ProductCard'

interface ProductGridProps {
  products: Product[]
  onAdd: (productId: string) => void
}

export function ProductGrid({ products, onAdd }: ProductGridProps) {
  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} />
      ))}
    </div>
  )
}

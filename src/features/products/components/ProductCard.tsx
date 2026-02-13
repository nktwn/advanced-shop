import { memo } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../../../shared/types/models'

interface ProductCardProps {
  product: Product
  onAdd: (productId: string) => void
}

function ProductCardComponent({ product, onAdd }: ProductCardProps) {
  return (
    <article className="card">
      <img src={product.image} alt={product.title} loading="lazy" />
      <div className="card-head">
        <span className="chip">{product.category}</span>
        <span className="rating">★ {product.rating.toFixed(1)}</span>
      </div>
      <h3 className="card-title">{product.title}</h3>
      <p className="card-description">{product.description}</p>
      <div className="card-meta">
        <p className="price">${product.price}</p>
        <p className="stock">In stock: {product.stock}</p>
      </div>
      <div className="actions">
        <Link to={`/shop/product/${product.id}`}>Details</Link>
        <button onClick={() => onAdd(product.id)}>Add to cart</button>
      </div>
    </article>
  )
}

export const ProductCard = memo(ProductCardComponent)

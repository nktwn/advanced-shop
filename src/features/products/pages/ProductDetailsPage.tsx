import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { addToCart } from '../../cart/cartSlice'
import { fetchProductByIdThunk } from '../productsSlice'

export default function ProductDetailsPage() {
  const { productId = '' } = useParams()
  const dispatch = useAppDispatch()
  const product = useAppSelector((state) => state.products.selected)

  useEffect(() => {
    if (productId) {
      void dispatch(fetchProductByIdThunk(productId))
    }
  }, [dispatch, productId])

  if (!product || product.id !== productId) {
    return <p>Loading details...</p>
  }

  return (
    <section className="details">
      <img src={product.image} alt={product.title} />
      <div>
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <p>Category: {product.category}</p>
        <p>Rating: {product.rating}</p>
        <p>Stock: {product.stock}</p>
        <button onClick={() => dispatch(addToCart({ productId: product.id }))}>Add to cart</button>
      </div>
    </section>
  )
}

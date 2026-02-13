import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { addToCart } from '../../cart/cartSlice'
import { ProductGrid } from '../components/ProductGrid'
import { fetchProductsThunk } from '../productsSlice'

export default function ProductCatalogPage() {
  const dispatch = useAppDispatch()
  const products = useAppSelector((state) => state.products.items)
  const status = useAppSelector((state) => state.products.status)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')

  useEffect(() => {
    if (products.length === 0) {
      void dispatch(fetchProductsThunk())
    }
  }, [dispatch, products.length])

  const categories = useMemo(
    () => ['all', ...new Set(products.map((item) => item.category))],
    [products],
  )

  const filteredProducts = useMemo(() => {
    return products
      .filter((item) => (category === 'all' ? true : item.category === category))
      .filter((item) => item.title.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => a.price - b.price)
  }, [products, category, query])

  const handleAdd = useCallback(
    (productId: string) => {
      dispatch(addToCart({ productId }))
    },
    [dispatch],
  )

  if (status === 'loading') {
    return <p>Loading products...</p>
  }

  return (
    <section className="catalog-shell">
      <div className="catalog-overview">
        <article>
          <span>Total products</span>
          <strong>{products.length}</strong>
        </article>
        <article>
          <span>Filtered</span>
          <strong>{filteredProducts.length}</strong>
        </article>
        <article>
          <span>Categories</span>
          <strong>{categories.length - 1}</strong>
        </article>
      </div>
      <div className="toolbar">
        <label>
          Search
          <input
            value={query}
            placeholder="Type product name..."
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          Category
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <h3>No matching products</h3>
          <p>Try another keyword or switch category.</p>
        </div>
      ) : null}
      <ProductGrid products={filteredProducts} onAdd={handleAdd} />
    </section>
  )
}

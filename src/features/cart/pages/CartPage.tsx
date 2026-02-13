import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { mockProducts } from '../../../data/mockDb'
import { clearCart, removeFromCart, updateQuantity } from '../cartSlice'
import { CartSummary } from '../components/CartSummary'

export default function CartPage() {
  const dispatch = useAppDispatch()
  const cartItems = useAppSelector((state) => state.cart.items)

  const lineItems = useMemo(() => {
    return cartItems
      .map((item) => {
        const product = mockProducts.find((entry) => entry.id === item.productId)
        if (!product) return null
        return {
          ...item,
          title: product.title,
          unitPrice: product.price,
          lineTotal: product.price * item.quantity,
        }
      })
      .filter(Boolean)
  }, [cartItems])

  const subtotal = useMemo(
    () => lineItems.reduce((sum, item) => sum + (item?.lineTotal ?? 0), 0),
    [lineItems],
  )

  const discount = subtotal > 300 ? subtotal * 0.05 : 0

  if (lineItems.length === 0) {
    return (
      <section className="section-shell">
        <h2>Your cart is empty</h2>
        <Link to="/shop">Browse catalog</Link>
      </section>
    )
  }

  return (
    <section className="section-shell">
      <div className="section-head">
        <h2>Cart</h2>
        <p>Review items before checkout</p>
      </div>
      <div className="cart-controls">
        <button className="ghost" onClick={() => dispatch(clearCart())}>
          Clear cart
        </button>
      </div>
      <div className="cart-layout">
        <ul className="cart-list">
          {lineItems.map((item) =>
            item ? (
              <li key={item.productId}>
                <div className="cart-item-name">
                  <strong>{item.title}</strong>
                  <span>${item.unitPrice.toFixed(2)} each</span>
                </div>
                <label className="qty-control">
                  Qty
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(event) =>
                      dispatch(
                        updateQuantity({
                          productId: item.productId,
                          quantity: Number(event.target.value),
                        }),
                      )
                    }
                  />
                </label>
                <strong className="line-total">${item.lineTotal.toFixed(2)}</strong>
                <button onClick={() => dispatch(removeFromCart({ productId: item.productId }))}>
                  Remove
                </button>
              </li>
            ) : null,
          )}
        </ul>
        <CartSummary subtotal={subtotal} discount={discount} />
      </div>
      <div className="cart-footer-actions">
        <Link to="/checkout">Proceed to checkout</Link>
      </div>
    </section>
  )
}

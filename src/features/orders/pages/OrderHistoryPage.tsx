import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useAppSelector } from '../../../app/hooks'
import { mockProducts } from '../../../data/mockDb'
import { getStoredOrders } from '../../../shared/storage/localStorage'

export default function OrderHistoryPage() {
  const user = useAppSelector((state) => state.auth.user)

  const orders = useMemo(() => {
    if (!user) return []
    return getStoredOrders().filter((order) => order.userId === user.id)
  }, [user])

  if (orders.length === 0) {
    return (
      <section className="section-shell">
        <div className="section-head">
          <h2>Orders</h2>
          <p>No orders yet.</p>
        </div>
        <Link to="/shop">Go shopping</Link>
      </section>
    )
  }

  return (
    <section className="section-shell">
      <div className="section-head">
        <h2>Orders</h2>
        <p>Your completed orders</p>
      </div>

      <div className="order-history">
        {orders.map((order) => (
          <article key={order.id} className="order-card">
            <header>
              <strong>Order #{order.id}</strong>
              <span>{new Date(order.createdAt).toLocaleString()}</span>
            </header>
            <p>
              {order.items.length} items, total <strong>${order.total.toFixed(2)}</strong>
            </p>
            <ul>
              {order.items.map((item) => {
                const product = mockProducts.find((entry) => entry.id === item.productId)
                return (
                  <li key={`${order.id}-${item.productId}`}>
                    <span>{product?.title ?? item.productId}</span>
                    <span>x{item.quantity}</span>
                  </li>
                )
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

import { useMemo } from 'react'
import { useAppSelector } from '../../../app/hooks'
import { getStoredOrders } from '../../../shared/storage/localStorage'

export default function ProfilePage() {
  const user = useAppSelector((state) => state.auth.user)
  const cartItems = useAppSelector((state) => state.cart.items)
  const orders = useMemo(
    () => (user ? getStoredOrders().filter((order) => order.userId === user.id) : []),
    [user],
  )

  const spentTotal = orders.reduce((sum, order) => sum + order.total, 0)
  const cartUnits = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  if (!user) {
    return <p>No profile data</p>
  }

  return (
    <section className="section-shell profile-shell">
      <div className="profile-hero">
        <div className="avatar">{user.name.slice(0, 1).toUpperCase()}</div>
        <div>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <span className="profile-badge">Local account</span>
        </div>
      </div>

      <div className="profile-metrics">
        <article>
          <span>Total orders</span>
          <strong>{orders.length}</strong>
        </article>
        <article>
          <span>Total spent</span>
          <strong>${spentTotal.toFixed(2)}</strong>
        </article>
        <article>
          <span>Items in cart</span>
          <strong>{cartUnits}</strong>
        </article>
      </div>

      <div className="profile-note">
        <p>
          Your session, cart and order history are saved in this browser via local storage.
        </p>
      </div>
    </section>
  )
}

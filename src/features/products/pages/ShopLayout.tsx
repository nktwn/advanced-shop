import { Outlet } from 'react-router-dom'

export default function ShopLayout() {
  return (
    <section className="section-shell">
      <div className="section-head">
        <h2>Catalog</h2>
      </div>
      <Outlet />
    </section>
  )
}

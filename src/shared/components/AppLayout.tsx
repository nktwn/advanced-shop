import { NavLink, Outlet } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { logout } from '../../features/auth/authSlice'
import './layout.css'

export function AppLayout() {
  const dispatch = useAppDispatch()
  const cartCount = useAppSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  )
  const user = useAppSelector((state) => state.auth.user)

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" aria-hidden />
      <div className="ambient ambient-two" aria-hidden />
      <div className="ambient ambient-three" aria-hidden />
      <header className="topbar">
        <h1 className="brand">
          <span className="brand-orb" />
          AdvancedFronted Final
        </h1>
        <nav className="main-nav">
          <NavLink className="nav-link" to="/shop">
            Shop
          </NavLink>
          <NavLink className="nav-link" to="/cart">
            Cart ({cartCount})
          </NavLink>
          {user ? (
            <NavLink className="nav-link" to="/orders">
              Orders
            </NavLink>
          ) : null}
          {user ? (
            <NavLink className="nav-link" to="/account/profile">
              Profile
            </NavLink>
          ) : (
            <>
              <NavLink className="nav-link" to="/account/login">
                Login
              </NavLink>
              <NavLink className="nav-link" to="/account/register">
                Register
              </NavLink>
            </>
          )}
        </nav>
        {user && (
          <button className="ghost" onClick={() => dispatch(logout())}>
            Sign out
          </button>
        )}
      </header>
      <main className="content-wrap">
        <Outlet />
      </main>
    </div>
  )
}

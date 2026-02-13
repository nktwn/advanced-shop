import { Link, Navigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { loginThunk } from '../authSlice'
import { LoginForm } from '../components/LoginForm'

export default function LoginPage() {
  const dispatch = useAppDispatch()
  const authState = useAppSelector((state) => state.auth)

  if (authState.isAuthenticated) {
    return <Navigate to="/account/profile" replace />
  }

  return (
    <section className="section-shell">
      <div className="section-head">
        <h2>Login</h2>
        <p>Use your registered account or demo examples from placeholders.</p>
      </div>
      <LoginForm
        isLoading={authState.status === 'loading'}
        error={authState.error}
        onSubmit={(payload) => {
          void dispatch(loginThunk(payload))
        }}
      />
      <p>
        No account yet? <Link to="/account/register">Register</Link>
      </p>
    </section>
  )
}

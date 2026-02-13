import { Link, Navigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { RegisterForm } from '../components/RegisterForm'
import { registerThunk } from '../authSlice'

export default function RegisterPage() {
  const dispatch = useAppDispatch()
  const authState = useAppSelector((state) => state.auth)

  if (authState.isAuthenticated) {
    return <Navigate to="/account/profile" replace />
  }

  return (
    <section className="section-shell">
      <div className="section-head">
        <h2>Create account</h2>
        <p>Register and keep your session and cart in local storage.</p>
      </div>
      <RegisterForm
        isLoading={authState.status === 'loading'}
        error={authState.error}
        onSubmit={(payload) => {
          void dispatch(registerThunk(payload))
        }}
      />
      <p>
        Already have an account? <Link to="/account/login">Sign in</Link>
      </p>
    </section>
  )
}

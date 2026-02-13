import { useState } from 'react'

interface LoginFormProps {
  onSubmit: (payload: { email: string; password: string }) => void
  isLoading: boolean
  error: string | null
}

export function LoginForm({ onSubmit, isLoading, error }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <form
      className="login-form"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit({ email, password })
      }}
    >
      <label>
        Email
        <input
          type="email"
          value={email}
          placeholder="nurkhat@example.com"
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>

      <label>
        Password
        <input
          type="password"
          value={password}
          placeholder="12345678"
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Signing in...' : 'Sign in'}
      </button>
      {error ? <p>{error}</p> : null}
    </form>
  )
}

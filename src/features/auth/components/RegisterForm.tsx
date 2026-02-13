import { useState } from 'react'

interface RegisterFormProps {
  onSubmit: (payload: { name: string; email: string; password: string }) => void
  isLoading: boolean
  error: string | null
}

export function RegisterForm({ onSubmit, isLoading, error }: RegisterFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [formError, setFormError] = useState<string | null>(null)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!name.trim() || !email.trim() || !password.trim()) {
      setFormError('All fields are required')
      return
    }

    if (password.length < 8) {
      setFormError('Password must be at least 8 characters')
      return
    }

    if (password !== confirmPassword) {
      setFormError('Passwords do not match')
      return
    }

    setFormError(null)
    onSubmit({ name: name.trim(), email: email.trim(), password })
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <label>
        Full name
        <input
          value={name}
          placeholder="Nurkhat Brat"
          onChange={(event) => setName(event.target.value)}
        />
      </label>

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
          placeholder="At least 8 characters"
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>

      <label>
        Confirm password
        <input
          type="password"
          value={confirmPassword}
          placeholder="Repeat password"
          onChange={(event) => setConfirmPassword(event.target.value)}
        />
      </label>

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Creating account...' : 'Create account'}
      </button>
      {formError ? <p>{formError}</p> : null}
      {error ? <p>{error}</p> : null}
    </form>
  )
}

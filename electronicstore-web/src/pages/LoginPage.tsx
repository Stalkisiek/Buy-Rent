import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApi } from '../api/useApi'
import { useAuth } from '../auth/useAuth'
import { ErrorBox } from '../components/ErrorBox'
import { Field, PrimaryButton, TextInput } from '../components/Field'

export function LoginPage() {
  const api = useApi()
  const auth = useAuth()
  const nav = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const res = await api.login({ email, password })
      auth.setToken(res.accessToken, res.expiresAtUtc)
      nav('/products')
    } catch (err) {
      const message = typeof err === 'object' && err && 'message' in err ? String((err as any).message) : 'Login failed.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 420 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700 }}>Login</h2>

      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, marginTop: 12 }}>
        <Field label="Email">
          <TextInput value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </Field>

        <Field label="Password">
          <TextInput
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            autoComplete="current-password"
          />
        </Field>

        {error ? <ErrorBox message={error} /> : null}

        <PrimaryButton type="submit" disabled={loading}>
          {loading ? 'Signing in…' : 'Login'}
        </PrimaryButton>
      </form>

      <p style={{ marginTop: 12 }}>
        No account? <Link to="/register">Register</Link>
      </p>
    </div>
  )
}

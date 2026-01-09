import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApi } from '../api/useApi'
import { ErrorBox } from '../components/ErrorBox'
import { Field, PrimaryButton, TextInput } from '../components/Field'

export function RegisterPage() {
  const api = useApi()
  const nav = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'User' | 'Admin'>('User')
  const [adminKey, setAdminKey] = useState('')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setLoading(true)

    try {
      await api.register({ email, password, role, adminKey: role === 'Admin' ? adminKey : undefined })
      setSuccess('Account created. You can log in now.')
      setTimeout(() => nav('/login'), 400)
    } catch (err) {
      const message = typeof err === 'object' && err && 'message' in err ? String((err as any).message) : 'Registration failed.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 460 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700 }}>Register</h2>

      <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, marginTop: 12 }}>
        <Field label="Email">
          <TextInput value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </Field>

        <Field label="Password">
          <TextInput value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
        </Field>

        <label style={{ display: 'grid', gap: 6 }}>
          <span style={{ fontSize: 14, color: '#111827' }}>Role</span>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value === 'Admin' ? 'Admin' : 'User')}
            style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #d1d5db' }}
          >
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>
        </label>

        {role === 'Admin' ? (
          <Field label="Admin registration key">
            <TextInput value={adminKey} onChange={(e) => setAdminKey(e.target.value)} />
          </Field>
        ) : null}

        {error ? <ErrorBox message={error} /> : null}
        {success ? (
          <div style={{ background: '#dcfce7', color: '#14532d', border: '1px solid #bbf7d0', padding: 12, borderRadius: 8 }}>
            {success}
          </div>
        ) : null}

        <PrimaryButton type="submit" disabled={loading}>
          {loading ? 'Creating…' : 'Create account'}
        </PrimaryButton>
      </form>

      <p style={{ marginTop: 12 }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApi } from '../api/useApi'
import type { RentalListItemDto } from '../api/types'
import { useAuth } from '../auth/useAuth'
import { ErrorBox } from '../components/ErrorBox'

export function RentalsPage() {
  const api = useApi()
  const { isAuthenticated } = useAuth()

  const [items, setItems] = useState<RentalListItemDto[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  async function load() {
    setError(null)
    setMessage(null)
    setLoading(true)

    try {
      const res = await api.getRentals()
      setItems(res)
    } catch (err) {
      const msg = typeof err === 'object' && err && 'message' in err ? String((err as any).message) : 'Failed to load rentals.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (isAuthenticated) void load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated])

  async function onReturn(id: number) {
    setError(null)
    setMessage(null)
    try {
      await api.returnRental(id)
      await load()
      setMessage('Returned.')
      setTimeout(() => setMessage(null), 800)
    } catch (err) {
      const msg = typeof err === 'object' && err && 'message' in err ? String((err as any).message) : 'Return failed.'
      setError(msg)
    }
  }

  if (!isAuthenticated) {
    return (
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 700 }}>Rentals</h2>
        <p style={{ marginTop: 12 }}>
          You need to <Link to="/login">login</Link> to see your rentals.
        </p>
      </div>
    )
  }

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 700 }}>Rentals</h2>

      {error ? <ErrorBox message={error} /> : null}
      {message ? (
        <div style={{ background: '#dcfce7', color: '#14532d', border: '1px solid #bbf7d0', padding: 12, borderRadius: 8, marginTop: 12 }}>
          {message}
        </div>
      ) : null}

      <div style={{ marginTop: 12, display: 'grid', gap: 10 }}>
        {items.map((r) => (
          <div key={r.id} style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
              <div>
                <div style={{ fontWeight: 700 }}>{r.productName}</div>
                <div style={{ color: '#6b7280', fontSize: 13 }}>Qty: {r.quantity} • Days: {r.days}</div>
              </div>

              <div>
                {r.isReturned ? (
                  <span style={{ color: '#065f46', fontWeight: 700 }}>Returned</span>
                ) : (
                  <button onClick={() => onReturn(r.id)} disabled={loading}>
                    Return
                  </button>
                )}
              </div>
            </div>

            <div style={{ marginTop: 8, color: '#6b7280', fontSize: 13 }}>
              Rented: {new Date(r.rentedAtUtc).toLocaleString()}
              {r.returnedAtUtc ? ` • Returned: ${new Date(r.returnedAtUtc).toLocaleString()}` : ''}
            </div>
          </div>
        ))}
        {items.length === 0 ? <div style={{ color: '#6b7280' }}>No rentals yet. You can create rentals from Products.</div> : null}
      </div>
    </div>
  )
}

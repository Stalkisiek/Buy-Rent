import { useEffect, useMemo, useState } from 'react'
import { useApi } from '../api/useApi'
import type { CartItemDto } from '../api/types'
import { ErrorBox } from '../components/ErrorBox'
import { PrimaryButton } from '../components/Field'
import { useAuth } from '../auth/useAuth'
import { Link } from 'react-router-dom'

export function CartPage() {
  const api = useApi()
  const { isAuthenticated } = useAuth()

  const [items, setItems] = useState<CartItemDto[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  const total = useMemo(() => {
    return items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)
  }, [items])

  async function load() {
    setMessage(null)
    setError(null)
    setLoading(true)

    try {
      const res = await api.getCart()
      setItems(res)
    } catch (err) {
      const msg = typeof err === 'object' && err && 'message' in err ? String((err as any).message) : 'Failed to load cart.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (isAuthenticated) void load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated])

  async function remove(productId: number) {
    setMessage(null)
    setError(null)
    try {
      await api.removeFromCart(productId)
      await load()
    } catch (err) {
      const msg = typeof err === 'object' && err && 'message' in err ? String((err as any).message) : 'Failed to remove item.'
      setError(msg)
    }
  }

  async function clear() {
    setMessage(null)
    setError(null)
    try {
      await api.clearCart()
      await load()
      setMessage('Cart cleared.')
    } catch (err) {
      const msg = typeof err === 'object' && err && 'message' in err ? String((err as any).message) : 'Failed to clear cart.'
      setError(msg)
    }
  }

  async function checkout() {
    setMessage(null)
    setError(null)
    try {
      const res = await api.purchase()
      await load()
      setMessage(`Purchased ${res.purchasedCount} item(s).`)
    } catch (err) {
      const msg = typeof err === 'object' && err && 'message' in err ? String((err as any).message) : 'Checkout failed.'
      setError(msg)
    }
  }

  if (!isAuthenticated) {
    return (
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 700 }}>Cart</h2>
        <p style={{ marginTop: 12 }}>
          You need to <Link to="/login">login</Link> to see your cart.
        </p>
      </div>
    )
  }

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 700 }}>Cart</h2>

      {error ? <ErrorBox message={error} /> : null}
      {message ? (
        <div style={{ background: '#dcfce7', color: '#14532d', border: '1px solid #bbf7d0', padding: 12, borderRadius: 8, marginTop: 12 }}>
          {message}
        </div>
      ) : null}

      <div style={{ marginTop: 12, border: '1px solid #e5e7eb', borderRadius: 10, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#f9fafb' }}>
            <tr>
              <th style={{ textAlign: 'left', padding: 10 }}>Product</th>
              <th style={{ textAlign: 'right', padding: 10 }}>Qty</th>
              <th style={{ textAlign: 'right', padding: 10 }}>Unit</th>
              <th style={{ textAlign: 'right', padding: 10 }}>Total</th>
              <th style={{ textAlign: 'right', padding: 10 }}></th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.productId}>
                <td style={{ padding: 10 }}>{i.productName}</td>
                <td style={{ padding: 10, textAlign: 'right' }}>{i.quantity}</td>
                <td style={{ padding: 10, textAlign: 'right' }}>${i.unitPrice.toFixed(2)}</td>
                <td style={{ padding: 10, textAlign: 'right' }}>${(i.unitPrice * i.quantity).toFixed(2)}</td>
                <td style={{ padding: 10, textAlign: 'right' }}>
                  <button onClick={() => remove(i.productId)}>Remove</button>
                </td>
              </tr>
            ))}
            {items.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ padding: 12, color: '#6b7280' }}>
                  Your cart is empty.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontWeight: 700, fontSize: 18 }}>Total: ${total.toFixed(2)}</div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={clear} disabled={loading || items.length === 0}>
            Clear
          </button>
          <PrimaryButton onClick={checkout} disabled={loading || items.length === 0}>
            Checkout
          </PrimaryButton>
        </div>
      </div>
    </div>
  )
}

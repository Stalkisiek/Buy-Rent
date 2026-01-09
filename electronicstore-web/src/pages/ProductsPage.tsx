import { useEffect, useMemo, useState } from 'react'
import { useApi } from '../api/useApi'
import type { Product, ProductCategory } from '../api/types'
import { ErrorBox } from '../components/ErrorBox'
import { Field, PrimaryButton, TextInput } from '../components/Field'

type SortOption = '' | 'name' | 'name_desc' | 'price' | 'price_desc' | 'stock' | 'stock_desc'

function formatCategory(category: ProductCategory) {
  const value = category as unknown
  if (typeof value === 'number') {
    switch (value) {
      case 1:
        return 'Computer'
      case 2:
        return 'Phone'
      case 3:
        return 'VR'
      case 4:
        return 'Console'
      case 5:
        return 'Accessories'
      default:
        return String(value)
    }
  }

  if (typeof value === 'string') {
    if (value.toLowerCase() === 'vr') return 'VR'
    if (value.toLowerCase() === 'accessory') return 'Accessories'
    return value
  }

  return ''
}

export function ProductsPage() {
  const api = useApi()

  const [q, setQ] = useState('')
  const [category, setCategory] = useState<ProductCategory | ''>('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sort, setSort] = useState<SortOption>('')

  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(12)

  const [items, setItems] = useState<Product[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const totalPages = useMemo(() => {
    const ps = typeof pageSize === 'number' && Number.isFinite(pageSize) && pageSize > 0 ? pageSize : 12
    const tc = typeof totalCount === 'number' && Number.isFinite(totalCount) && totalCount >= 0 ? totalCount : 0
    return Math.max(1, Math.ceil(tc / ps))
  }, [totalCount, pageSize])

  async function load() {
    setError(null)
    setLoading(true)

    try {
      const res = await api.getProducts({
        q: q || undefined,
        category: category || undefined,
        minPurchasePrice: minPrice ? Number(minPrice) : undefined,
        maxPurchasePrice: maxPrice ? Number(maxPrice) : undefined,
        page,
        pageSize,
        sort: sort || undefined,
      })

      setItems(res.items)
      setTotalCount(res.totalCount)
    } catch (err) {
      const message = typeof err === 'object' && err && 'message' in err ? String((err as any).message) : 'Failed to load products.'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize, sort])

  async function onSearch(e: React.FormEvent) {
    e.preventDefault()
    setPage(1)
    await load()
  }

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 700 }}>Products</h2>

      <form
        onSubmit={onSearch}
        style={{
          display: 'grid',
          gap: 12,
          gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
          alignItems: 'end',
          marginTop: 12,
        }}
      >
        <div style={{ gridColumn: 'span 2' }}>
          <Field label="Search">
            <TextInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name or description" />
          </Field>
        </div>

        <div>
          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ fontSize: 14, color: '#111827' }}>Category</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #d1d5db' }}
            >
              <option value="">All</option>
              <option value="Computer">Computer</option>
              <option value="Phone">Phone</option>
              <option value="Vr">VR</option>
              <option value="Console">Console</option>
              <option value="Accessory">Accessories</option>
            </select>
          </label>
        </div>

        <div>
          <Field label="Min price">
            <TextInput value={minPrice} onChange={(e) => setMinPrice(e.target.value)} type="number" step="0.01" />
          </Field>
        </div>

        <div>
          <Field label="Max price">
            <TextInput value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} type="number" step="0.01" />
          </Field>
        </div>

        <div>
          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ fontSize: 14, color: '#111827' }}>Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #d1d5db' }}
            >
              <option value="">Default</option>
              <option value="name">Name (A-Z)</option>
              <option value="name_desc">Name (Z-A)</option>
              <option value="price">Price (low-high)</option>
              <option value="price_desc">Price (high-low)</option>
              <option value="stock">Stock (low-high)</option>
              <option value="stock_desc">Stock (high-low)</option>
            </select>
          </label>
        </div>

        <div>
          <PrimaryButton type="submit" disabled={loading}>
            {loading ? 'Loading…' : 'Search'}
          </PrimaryButton>
        </div>
      </form>

      {error ? <ErrorBox message={error} /> : null}

      <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ color: '#374151' }}>
          Page {page} / {totalPages} • {totalCount} items
        </div>

        <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ color: '#374151' }}>Page size</span>
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value))
              setPage(1)
            }}
          >
            <option value={8}>8</option>
            <option value={12}>12</option>
            <option value={20}>20</option>
          </select>
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12, marginTop: 12 }}>
        {items.map((p) => (
          <div key={p.id} style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
              <div>
                <div style={{ fontWeight: 700 }}>{p.name}</div>
                <div style={{ color: '#6b7280', fontSize: 13 }}>{formatCategory(p.category)}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 700 }}>${p.purchasePrice.toFixed(2)}</div>
                <div style={{ marginTop: 4, color: p.stock > 0 ? '#065f46' : '#991b1b', fontSize: 13 }}>
                  In stock: <b>{p.stock}</b>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 10, color: '#374151' }}>{p.description}</div>

            <div style={{ marginTop: 10, display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }}>
              <AddToCartButton product={p} />
            </div>

            <div style={{ marginTop: 8 }}>
              <RentButton product={p} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 16 }}>
        <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1}>
          Prev
        </button>
        <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page >= totalPages}>
          Next
        </button>
      </div>
    </div>
  )
}

function AddToCartButton({ product }: { product: Product }) {
  const api = useApi()
  const [quantity, setQuantity] = useState(1)
  const [status, setStatus] = useState<string | null>(null)

  async function add() {
    setStatus(null)
    try {
      await api.addToCart({ productId: product.id, quantity })
      setStatus('Added')
      setTimeout(() => setStatus(null), 800)
    } catch (err) {
      const message = typeof err === 'object' && err && 'message' in err ? String((err as any).message) : 'Failed.'
      setStatus(message)
    }
  }

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <div style={{ display: 'grid', gap: 6 }}>
        <div style={{ color: '#991b1b', fontSize: 12, fontWeight: 700, lineHeight: 1 }}>Buy</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <div style={{ display: 'grid', gap: 4 }}>
            <div style={{ color: '#6b7280', fontSize: 12, lineHeight: 1 }}>Quantity</div>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              style={{ width: 70, padding: '6px 8px', borderRadius: 8, border: '1px solid #d1d5db' }}
            />
          </div>
          <button onClick={add} disabled={product.stock <= 0}>
            Add to cart
          </button>
          {status ? <span style={{ fontSize: 12, color: '#374151' }}>{status}</span> : null}
        </div>
      </div>
    </div>
  )
}

function RentButton({ product }: { product: Product }) {
  const api = useApi()
  const [quantity, setQuantity] = useState(1)
  const [days, setDays] = useState(1)
  const [status, setStatus] = useState<string | null>(null)

  async function rent() {
    setStatus(null)
    try {
      const res = await api.createRental({ productId: product.id, quantity, days })
      setStatus(`Rented (#${res.id})`)
      setTimeout(() => setStatus(null), 1200)
    } catch (err) {
      const message = typeof err === 'object' && err && 'message' in err ? String((err as any).message) : 'Failed.'
      setStatus(message)
    }
  }

  return (
    <div style={{ display: 'grid', gap: 6 }}>
      <div style={{ color: '#991b1b', fontSize: 12, fontWeight: 700, lineHeight: 1 }}>Rent</div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ display: 'grid', gap: 4 }}>
          <div style={{ color: '#6b7280', fontSize: 12, lineHeight: 1 }}>Quantity</div>
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            style={{ width: 86, padding: '6px 8px', borderRadius: 8, border: '1px solid #d1d5db' }}
          />
        </div>
        <div style={{ display: 'grid', gap: 4 }}>
          <div style={{ color: '#6b7280', fontSize: 12, lineHeight: 1 }}>Days</div>
          <input
            type="number"
            min={1}
            value={days}
            onChange={(e) => setDays(Math.max(1, Number(e.target.value)))}
            style={{ width: 86, padding: '6px 8px', borderRadius: 8, border: '1px solid #d1d5db' }}
          />
        </div>
        <button onClick={rent} disabled={product.stock <= 0}>
          Rent
        </button>
        {status ? <span style={{ fontSize: 12, color: '#374151' }}>{status}</span> : null}
      </div>
    </div>
  )
}

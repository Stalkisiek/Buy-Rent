import { useEffect, useMemo, useState } from 'react'
import { useApi } from '../api/useApi'
import type { Product, ProductCategory } from '../api/types'
import { ErrorBox } from '../components/ErrorBox'
import { Field, PrimaryButton, TextInput } from '../components/Field'

type SortOption = '' | 'name' | 'name_desc' | 'price' | 'price_desc' | 'stock' | 'stock_desc'

type ProductForm = {
  name: string
  description: string
  category: ProductCategory | ''
  purchasePrice: string
  rentalPricePerDay: string
  stock: string
}

const emptyForm: ProductForm = {
  name: '',
  description: '',
  category: '',
  purchasePrice: '',
  rentalPricePerDay: '',
  stock: '0',
}

function toNumber(value: string, fallback: number) {
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

function requireCategory(v: ProductCategory | ''): ProductCategory {
  if (v === '') throw new Error('Category is required.')
  return v
}

function categoryToName(v: ProductCategory | ''): string | '' {
  if (v === '') return ''
  const value: unknown = v
  if (typeof value === 'number') {
    switch (value) {
      case 1:
        return 'Computer'
      case 2:
        return 'Phone'
      case 3:
        return 'Vr'
      case 4:
        return 'Console'
      case 5:
        return 'Accessory'
      default:
        return String(value)
    }
  }

  return String(value)
}

export function AdminProductsPage() {
  const api = useApi()

  const [q, setQ] = useState('')
  const [category, setCategory] = useState<ProductCategory | ''>('')
  const [sort, setSort] = useState<SortOption>('')

  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(20)

  const [items, setItems] = useState<Product[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [createForm, setCreateForm] = useState<ProductForm>(emptyForm)

  const totalPages = useMemo(() => {
    const ps = typeof pageSize === 'number' && Number.isFinite(pageSize) && pageSize > 0 ? pageSize : 20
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

  async function createProduct(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    try {
      await api.createProduct({
        name: createForm.name,
        description: createForm.description,
        category: requireCategory(createForm.category),
        purchasePrice: toNumber(createForm.purchasePrice, 0),
        rentalPricePerDay: toNumber(createForm.rentalPricePerDay, 0),
        stock: Math.max(0, Math.trunc(toNumber(createForm.stock, 0))),
      })

      setCreateForm(emptyForm)
      await load()
    } catch (err) {
      const message = typeof err === 'object' && err && 'message' in err ? String((err as any).message) : 'Failed to create product.'
      setError(message)
    }
  }

  async function updateProduct(id: number, form: ProductForm) {
    setError(null)
    try {
      await api.updateProduct(id, {
        name: form.name,
        description: form.description,
        category: requireCategory(form.category),
        purchasePrice: toNumber(form.purchasePrice, 0),
        rentalPricePerDay: toNumber(form.rentalPricePerDay, 0),
        stock: Math.max(0, Math.trunc(toNumber(form.stock, 0))),
      })
      await load()
    } catch (err) {
      const message = typeof err === 'object' && err && 'message' in err ? String((err as any).message) : 'Failed to update product.'
      setError(message)
    }
  }

  async function deleteProduct(id: number) {
    if (!confirm('Delete this product?')) return

    setError(null)
    try {
      await api.deleteProduct(id)
      await load()
    } catch (err) {
      const message = typeof err === 'object' && err && 'message' in err ? String((err as any).message) : 'Failed to delete product.'
      setError(message)
    }
  }

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 700 }}>Admin • Products</h2>
      <p style={{ marginTop: 6, color: '#6b7280' }}>
        Create, edit and delete product listings. Requires an Admin token.
      </p>

      {error ? <ErrorBox message={error} /> : null}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 12 }}>
        <div style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: 12 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 8 }}>Create product</h3>
          <form onSubmit={createProduct} style={{ display: 'grid', gap: 10 }}>
            <Field label="Name">
              <TextInput value={createForm.name} onChange={(e) => setCreateForm((f) => ({ ...f, name: e.target.value }))} />
            </Field>

            <Field label="Description">
              <TextInput value={createForm.description} onChange={(e) => setCreateForm((f) => ({ ...f, description: e.target.value }))} />
            </Field>

            <label style={{ display: 'grid', gap: 6 }}>
              <span style={{ fontSize: 14, color: '#111827' }}>Category</span>
              <select
                value={createForm.category}
                onChange={(e) => setCreateForm((f) => ({ ...f, category: e.target.value as any }))}
                style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #d1d5db' }}
              >
                <option value="">Select…</option>
                <option value="Computer">Computer</option>
                <option value="Phone">Phone</option>
                <option value="Vr">VR</option>
                <option value="Console">Console</option>
                <option value="Accessory">Accessories</option>
              </select>
            </label>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <Field label="Purchase price">
                <TextInput
                  value={createForm.purchasePrice}
                  onChange={(e) => setCreateForm((f) => ({ ...f, purchasePrice: e.target.value }))}
                  type="number"
                  step="0.01"
                />
              </Field>
              <Field label="Rental / day">
                <TextInput
                  value={createForm.rentalPricePerDay}
                  onChange={(e) => setCreateForm((f) => ({ ...f, rentalPricePerDay: e.target.value }))}
                  type="number"
                  step="0.01"
                />
              </Field>
            </div>

            <Field label="Stock">
              <TextInput
                value={createForm.stock}
                onChange={(e) => setCreateForm((f) => ({ ...f, stock: e.target.value }))}
                type="number"
                step="1"
              />
            </Field>

            <PrimaryButton type="submit" disabled={loading || !createForm.name || !createForm.category}>
              Create
            </PrimaryButton>
          </form>
        </div>

        <div style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: 12 }}>
          <h3 style={{ fontWeight: 700, marginBottom: 8 }}>Find products</h3>

          <form
            onSubmit={onSearch}
            style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', alignItems: 'end' }}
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
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </label>
          </div>

          <div style={{ display: 'grid', gap: 10, marginTop: 12 }}>
            {items.map((p) => (
              <AdminProductRow key={p.id} p={p} onSave={updateProduct} onDelete={deleteProduct} />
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
      </div>
    </div>
  )
}

function AdminProductRow({
  p,
  onSave,
  onDelete,
}: {
  p: Product
  onSave: (id: number, form: ProductForm) => Promise<void>
  onDelete: (id: number) => Promise<void>
}) {
  const [form, setForm] = useState<ProductForm>(() => ({
    name: p.name,
    description: p.description,
    category: categoryToName(p.category) as any,
    purchasePrice: String(p.purchasePrice),
    rentalPricePerDay: String(p.rentalPricePerDay),
    stock: String(p.stock),
  }))

  const [saving, setSaving] = useState(false)

  async function save() {
    setSaving(true)
    try {
      await onSave(p.id, form)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center' }}>
        <div style={{ fontWeight: 700 }}>#{p.id}</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={save} disabled={saving || !form.name || !form.category}>
            {saving ? 'Saving…' : 'Save'}
          </button>
          <button onClick={() => onDelete(p.id)} style={{ color: '#991b1b' }}>
            Delete
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1fr', gap: 10, marginTop: 10 }}>
        <Field label="Name">
          <TextInput value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
        </Field>

        <Field label="Description">
          <TextInput value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
        </Field>

        <label style={{ display: 'grid', gap: 6 }}>
          <span style={{ fontSize: 14, color: '#111827' }}>Category</span>
          <select
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as any }))}
            style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #d1d5db' }}
          >
            <option value="Computer">Computer</option>
            <option value="Phone">Phone</option>
            <option value="Vr">VR</option>
            <option value="Console">Console</option>
            <option value="Accessory">Accessories</option>
          </select>
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 10 }}>
        <Field label="Purchase price">
          <TextInput
            value={form.purchasePrice}
            onChange={(e) => setForm((f) => ({ ...f, purchasePrice: e.target.value }))}
            type="number"
            step="0.01"
          />
        </Field>

        <Field label="Rental / day">
          <TextInput
            value={form.rentalPricePerDay}
            onChange={(e) => setForm((f) => ({ ...f, rentalPricePerDay: e.target.value }))}
            type="number"
            step="0.01"
          />
        </Field>

        <Field label="Stock">
          <TextInput value={form.stock} onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))} type="number" step="1" />
        </Field>
      </div>
    </div>
  )
}

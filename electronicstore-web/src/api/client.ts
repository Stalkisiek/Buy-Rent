import type {
  AddToCartRequest,
  AuthResponse,
  CartItemDto,
  CreateProductRequest,
  CreateRentalRequest,
  LoginRequest,
  PagedResult,
  Product,
  ProductCategory,
  PurchaseResult,
  RegisterRequest,
  RentalListItemDto,
  UpdateProductRequest,
} from './types'

export type ApiError = {
  status: number
  message: string
}

const apiBaseUrl = (import.meta as any).env?.VITE_API_BASE_URL as string | undefined

function joinUrl(base: string, path: string) {
  const b = base.endsWith('/') ? base.slice(0, -1) : base
  const p = path.startsWith('/') ? path : `/${path}`
  return `${b}${p}`
}

export type ProductSort =
  | 'name'
  | 'name_desc'
  | 'price'
  | 'price_desc'
  | 'stock'
  | 'stock_desc'

export type ProductsQuery = {
  q?: string
  category?: ProductCategory
  minPurchasePrice?: number
  maxPurchasePrice?: number
  page?: number
  pageSize?: number
  sort?: ProductSort
}

function toQueryString(params: Record<string, unknown>) {
  const usp = new URLSearchParams()

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue
    if (typeof value === 'number' && Number.isNaN(value)) continue

    if (typeof value === 'string' && value.trim().length === 0) continue

    usp.set(key, String(value))
  }

  const s = usp.toString()
  return s ? `?${s}` : ''
}

async function readErrorMessage(res: Response) {
  const contentType = res.headers.get('content-type') ?? ''
  if (contentType.includes('application/json')) {
    try {
      const body = (await res.json()) as { error?: string }
      if (body?.error) return body.error
    } catch {
      return res.statusText
    }
  }

  try {
    const text = await res.text()
    return text || res.statusText
  } catch {
    return res.statusText
  }
}

export class ApiClient {
  private readonly getToken: () => string | null

  constructor(getToken: () => string | null) {
    this.getToken = getToken
  }

  private async request<T>(path: string, init?: RequestInit): Promise<T> {
    const token = this.getToken()

    const headers = new Headers(init?.headers)
    if (!headers.has('content-type') && init?.body) {
      headers.set('content-type', 'application/json')
    }
    if (token) {
      headers.set('authorization', `Bearer ${token}`)
    }

    const url = apiBaseUrl ? joinUrl(apiBaseUrl, path) : path

    const res = await fetch(url, {
      ...init,
      headers,
    })

    if (!res.ok) {
      const message = await readErrorMessage(res)
      throw { status: res.status, message } satisfies ApiError
    }

    if (res.status === 204) return undefined as T

    const contentType = res.headers.get('content-type') ?? ''
    if (!contentType.includes('application/json')) return (await res.text()) as T

    return (await res.json()) as T
  }

  register(body: RegisterRequest) {
    return this.request<void>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(body),
    })
  }

  login(body: LoginRequest) {
    return this.request<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(body),
    })
  }

  getProducts(query: ProductsQuery) {
    const qs = toQueryString({
      q: query.q,
      category: query.category,
      minPurchasePrice: query.minPurchasePrice,
      maxPurchasePrice: query.maxPurchasePrice,
      page: query.page,
      pageSize: query.pageSize,
      sort: query.sort,
    })

    return this.request<any>(`/api/products${qs}`).then((raw) => {
      const totalCount =
        typeof raw?.totalCount === 'number'
          ? raw.totalCount
          : typeof raw?.TotalCount === 'number'
            ? raw.TotalCount
            : typeof raw?.total === 'number'
              ? raw.total
              : typeof raw?.Total === 'number'
                ? raw.Total
                : 0

      const page = typeof raw?.page === 'number' ? raw.page : raw?.Page ?? query.page ?? 1
      const pageSize =
        typeof raw?.pageSize === 'number' ? raw.pageSize : raw?.PageSize ?? query.pageSize ?? 12
      const items = Array.isArray(raw?.items) ? raw.items : raw?.Items ?? []

      return { page, pageSize, totalCount, items } satisfies PagedResult<Product>
    })
  }

  getProduct(id: number) {
    return this.request<Product>(`/api/products/${id}`)
  }

  createProduct(body: CreateProductRequest) {
    return this.request<Product>('/api/products', {
      method: 'POST',
      body: JSON.stringify(body),
    })
  }

  updateProduct(id: number, body: UpdateProductRequest) {
    return this.request<void>(`/api/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    })
  }

  deleteProduct(id: number) {
    return this.request<void>(`/api/products/${id}`, { method: 'DELETE' })
  }

  getCart() {
    return this.request<CartItemDto[]>('/api/cart')
  }

  addToCart(body: AddToCartRequest) {
    return this.request<void>('/api/cart/items', {
      method: 'POST',
      body: JSON.stringify(body),
    })
  }

  removeFromCart(productId: number) {
    return this.request<void>(`/api/cart/items/${productId}`, { method: 'DELETE' })
  }

  clearCart() {
    return this.request<void>('/api/cart', { method: 'DELETE' })
  }

  purchase() {
    return this.request<PurchaseResult>('/api/checkout/purchase', { method: 'POST' })
  }

  getRentals() {
    return this.request<RentalListItemDto[]>('/api/rentals')
  }

  createRental(body: CreateRentalRequest) {
    return this.request<{ id: number }>('/api/rentals', {
      method: 'POST',
      body: JSON.stringify(body),
    })
  }

  returnRental(rentalId: number) {
    return this.request<void>(`/api/rentals/${rentalId}/return`, { method: 'POST' })
  }
}

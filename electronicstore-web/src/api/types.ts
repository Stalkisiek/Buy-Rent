export type ProductCategory = 'Computer' | 'Phone' | 'Vr' | 'Console' | 'Accessory' | number

export type Product = {
  id: number
  name: string
  description: string
  category: ProductCategory
  purchasePrice: number
  rentalPricePerDay: number
  stock: number
}

export type PagedResult<T> = {
  page: number
  pageSize: number
  totalCount: number
  items: T[]
}

export type AuthResponse = {
  accessToken: string
  expiresAtUtc: string
}

export type RegisterRequest = {
  email: string
  password: string
  role?: 'User' | 'Admin'
  adminKey?: string
}

export type LoginRequest = {
  email: string
  password: string
}

export type CartItemDto = {
  productId: number
  productName: string
  quantity: number
  unitPrice: number
}

export type AddToCartRequest = {
  productId: number
  quantity: number
}

export type PurchaseResult = {
  purchasedCount: number
}

export type RentalListItemDto = {
  id: number
  productId: number
  productName: string
  quantity: number
  days: number
  isReturned: boolean
  rentedAtUtc: string
  returnedAtUtc: string | null
}

export type CreateRentalRequest = {
  productId: number
  quantity: number
  days: number
}

export type CreateProductRequest = {
  name: string
  description: string
  category: ProductCategory
  purchasePrice: number
  rentalPricePerDay: number
  stock: number
}

export type UpdateProductRequest = CreateProductRequest

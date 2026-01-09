import { Navigate, Route, Routes } from 'react-router-dom'
import { ProductsPage } from '../pages/ProductsPage'
import { LoginPage } from '../pages/LoginPage'
import { RegisterPage } from '../pages/RegisterPage'
import { CartPage } from '../pages/CartPage'
import { RentalsPage } from '../pages/RentalsPage'
import { AdminProductsPage } from '../pages/AdminProductsPage'
import { useAuth } from '../auth/useAuth'

function AdminOnly({ children }: { children: React.ReactElement }) {
  const { isAdmin } = useAuth()
  if (!isAdmin) return <Navigate to="/products" replace />
  return children
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/products" replace />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/rentals" element={<RentalsPage />} />
      <Route
        path="/admin/products"
        element={
          <AdminOnly>
            <AdminProductsPage />
          </AdminOnly>
        }
      />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="*" element={<Navigate to="/products" replace />} />
    </Routes>
  )
}

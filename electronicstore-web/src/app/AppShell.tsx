import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'

const navLinkClassName = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'font-semibold underline' : 'text-blue-700 hover:underline'

export function AppShell() {
  const { isAuthenticated, isAdmin, logout } = useAuth()

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: 16 }}>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Link to="/products" style={{ fontWeight: 700 }}>
            Buy&Rent
          </Link>
          <nav style={{ display: 'flex', gap: 12 }}>
            <NavLink className={navLinkClassName} to="/products">
              Products
            </NavLink>
            <NavLink className={navLinkClassName} to="/cart">
              Cart
            </NavLink>
            <NavLink className={navLinkClassName} to="/rentals">
              Rentals
            </NavLink>
            {isAdmin ? (
              <NavLink className={navLinkClassName} to="/admin/products">
                Admin
              </NavLink>
            ) : null}
          </nav>
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {isAuthenticated ? (
            <button onClick={logout}>
              Logout
            </button>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </header>

      <main style={{ marginTop: 16 }}>
        <Outlet />
      </main>
    </div>
  )
}

import { createContext } from 'react'

export type AuthState = {
  accessToken: string | null
  expiresAtUtc: string | null
  roles: string[]
}

export type AuthContextValue = {
  state: AuthState
  isAuthenticated: boolean
  isAdmin: boolean
  setToken: (token: string, expiresAtUtc: string) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

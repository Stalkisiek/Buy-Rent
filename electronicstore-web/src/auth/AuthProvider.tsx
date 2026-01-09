import { useMemo, useState } from 'react'
import type { PropsWithChildren } from 'react'
import { AuthContext } from './AuthContext'
import { authStorage } from './authStorage'

function parseJwtPayload(token: string): any | null {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const b64 = parts[1]
    const normalized = b64.replace(/-/g, '+').replace(/_/g, '/')
    const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), '=')
    const json = atob(padded)
    return JSON.parse(json)
  } catch {
    return null
  }
}

function extractRolesFromToken(token: string | null): string[] {
  if (!token) return []
  const payload = parseJwtPayload(token)
  if (!payload || typeof payload !== 'object') return []

  const candidates = [
    payload.role,
    payload.roles,
    payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'],
  ]

  const roles: string[] = []
  for (const c of candidates) {
    if (typeof c === 'string') roles.push(c)
    else if (Array.isArray(c)) {
      for (const r of c) if (typeof r === 'string') roles.push(r)
    }
  }

  return Array.from(new Set(roles))
}

export function AuthProvider({ children }: PropsWithChildren) {
  const stored = authStorage.get()
  const [accessToken, setAccessToken] = useState<string | null>(stored?.accessToken ?? null)
  const [expiresAtUtc, setExpiresAtUtc] = useState<string | null>(stored?.expiresAtUtc ?? null)

  const value = useMemo(() => {
    const isAuthenticated = Boolean(accessToken)
    const roles = extractRolesFromToken(accessToken)
    const isAdmin = roles.some((r) => r.toLowerCase() === 'admin')

    return {
      state: { accessToken, expiresAtUtc, roles },
      isAuthenticated,
      isAdmin,
      setToken: (token: string, expUtc: string) => {
        setAccessToken(token)
        setExpiresAtUtc(expUtc)
        authStorage.set({ accessToken: token, expiresAtUtc: expUtc })
      },
      logout: () => {
        setAccessToken(null)
        setExpiresAtUtc(null)
        authStorage.clear()
      },
    }
  }, [accessToken, expiresAtUtc])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

const tokenKey = 'es_access_token'
const expiresAtUtcKey = 'es_expires_at_utc'

export type StoredAuth = {
  accessToken: string
  expiresAtUtc: string
}

export const authStorage = {
  get(): StoredAuth | null {
    const accessToken = localStorage.getItem(tokenKey)
    const expiresAtUtc = localStorage.getItem(expiresAtUtcKey)

    if (!accessToken || !expiresAtUtc) return null
    return { accessToken, expiresAtUtc }
  },

  set(auth: StoredAuth) {
    localStorage.setItem(tokenKey, auth.accessToken)
    localStorage.setItem(expiresAtUtcKey, auth.expiresAtUtc)
  },

  clear() {
    localStorage.removeItem(tokenKey)
    localStorage.removeItem(expiresAtUtcKey)
  },
}

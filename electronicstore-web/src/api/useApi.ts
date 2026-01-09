import { useMemo } from 'react'
import { ApiClient } from './client'
import { useAuth } from '../auth/useAuth'

export function useApi() {
  const { state } = useAuth()

  return useMemo(() => {
    return new ApiClient(() => state.accessToken)
  }, [state.accessToken])
}

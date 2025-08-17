'use client'

import { useState, useCallback } from 'react'


interface UseApiOptions<T> {
  onSuccess?: (data: T) => void
  onError?: (error: string) => void
}

interface UseApiReturn<T> {
  data: T | null
  loading: boolean
  error: string | null
  execute: (...args: unknown[]) => Promise<void>
  reset: () => void
}

export function useApi<T = unknown>(
  apiCall: (...args: unknown[]) => Promise<T>,
  options: UseApiOptions<T> = {}
): UseApiReturn<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const execute = useCallback(async (...args: unknown[]) => {
    try {
      setLoading(true)
      setError(null)
      
      const result = await apiCall(...args)
      setData(result)
      
      if (options.onSuccess) {
        options.onSuccess(result)
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Terjadi kesalahan'
      setError(errorMessage)
      
      if (options.onError) {
        options.onError(errorMessage)
      }
    } finally {
      setLoading(false)
    }
  }, [apiCall, options])

  const reset = useCallback(() => {
    setData(null)
    setError(null)
    setLoading(false)
  }, [])

  return {
    data,
    loading,
    error,
    execute,
    reset
  }
}

// Predefined hooks for common operations
// Note: Use useApi directly for now to avoid type conflicts
// Example: useApi(apiClient.login) or useApi(() => apiClient.getUser())

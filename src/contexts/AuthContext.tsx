'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getStoredSession, setStoredSession, clearStoredSession } from '@/lib/session'

interface User {
  id: string
  name: string
  phone: string
  email?: string
  gender?: string
  role?: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  checkUserStatus: (phone: string, country_code?: string) => Promise<{ user_status: 'existing' | 'new'; data: { phone: string; name?: string; email?: string; gender?: string } }>
  sendOTP: (phone: string, country_code?: string) => Promise<{ success: boolean; message: string; data: { phone: string; expires_in: number; expires_at: string; delivery_method: string } }>
  verifyOTP: (phone: string, otp: string) => Promise<void>
  register: (credentials: { name: string; phone: string; gender: string; country_code?: string; email?: string }) => Promise<void>
  logout: () => Promise<void>
  checkAuth: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  const checkAuth = async () => {
    try {
      setIsLoading(true)
      
      // Check if we have a stored session
      const session = getStoredSession()
      if (session && session.user) {
        setUser(session.user)
        return
      }
      
      // If no session, try to get user from backend
      const response = await fetch('/api/auth/me')
      
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      } else {
        setUser(null)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }

  const checkUserStatus = async (phone: string, country_code: string = '62') => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/auth/check-user-status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone, country_code }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Gagal cek status user')
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error('Check user status error:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const sendOTP = async (phone: string, country_code: string = '62') => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone, country_code }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Gagal mengirim OTP')
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error('Send OTP error:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const verifyOTP = async (phone: string, otp: string) => {
    try {
      setIsLoading(true)
      
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone, otp_code: otp }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Verifikasi OTP gagal')
      }

      const data = await response.json()
      setUser(data.data.user)
      
      // Store session in localStorage
      const sessionData = {
        userId: data.data.user.id.toString(),
        user: data.data.user,
        accessToken: data.data.token,
        expiresAt: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
      }
      setStoredSession(sessionData)
      
      // Redirect to dashboard or intended page
      const urlParams = new URLSearchParams(window.location.search)
      const redirect = urlParams.get('redirect') || '/dashboard'
      router.push(redirect)
    } catch (error) {
      console.error('Verify OTP error:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

           const register = async (credentials: { name: string; phone: string; gender: string; country_code?: string; email?: string }) => {
           try {
             setIsLoading(true)
             
             const response = await fetch('/api/auth/register', {
               method: 'POST',
               headers: {
                 'Content-Type': 'application/json',
               },
               body: JSON.stringify(credentials),
             })
       
             if (!response.ok) {
               const errorData = await response.json()
               
               // Check if it's a 409 error (user already exists)
               if (response.status === 409) {
                 throw new Error('User with this phone number already exists.')
               }
               
               throw new Error(errorData.error || 'Registrasi gagal')
             }
       
             // After successful registration, redirect to OTP verification
             router.push(`/verify-otp?phone=${credentials.phone}&from=register`)
           } catch (error) {
             console.error('Register error:', error)
             throw error
           } finally {
             setIsLoading(false)
           }
         }

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setUser(null)
      clearStoredSession()
      router.push('/login')
    }
  }

  useEffect(() => {
    checkAuth()
  }, [])

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    checkUserStatus,
    sendOTP,
    verifyOTP,
    register,
    logout,
    checkAuth,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

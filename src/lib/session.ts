// Session management for cross-service architecture
// Frontend stores session in localStorage, backend handles authentication

export interface SessionData {
  userId: string
  user: {
    id: string
    name: string
    phone: string
    email?: string
    gender?: string
    role?: string
  }
  accessToken: string
  expiresAt: number
}

// For cross-service, we don't need to encrypt/decrypt on frontend
// Backend handles JWT tokens directly
export function getStoredSession(): SessionData | null {
  if (typeof window === 'undefined') return null
  
  try {
    const sessionStr = localStorage.getItem('session')
    if (!sessionStr) return null
    
    const session = JSON.parse(sessionStr)
    if (session.expiresAt && Date.now() > session.expiresAt) {
      localStorage.removeItem('session')
      return null
    }
    
    return session
  } catch {
    return null
  }
}

export function setStoredSession(sessionData: SessionData): void {
  if (typeof window === 'undefined') return
  
  localStorage.setItem('session', JSON.stringify(sessionData))
}

export function clearStoredSession(): void {
  if (typeof window === 'undefined') return
  
  localStorage.removeItem('session')
}

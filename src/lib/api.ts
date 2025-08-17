import axios, { AxiosInstance, AxiosRequestConfig } from 'axios'
import { env } from '@/config/env'

// Base API configuration
const API_BASE_URL = env.API_BASE_URL

class ApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      withCredentials: false, // No need for cookies in cross-service
    })

    // Request interceptor to add auth headers
    this.client.interceptors.request.use(
      async (config) => {
        // Add Authorization header if we have a token
        const token = this.getStoredToken()
        if (token) {
          config.headers['Authorization'] = `Bearer ${token}`
        }

        return config
      },
      (error) => Promise.reject(error)
    )

    // Response interceptor to handle auth errors
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          // Token expired or invalid, clear local storage
          this.clearStoredToken()
          // Redirect to login if not already there
          if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
            window.location.href = '/login'
          }
        }
        return Promise.reject(error)
      }
    )
  }



  // Check user status before sending OTP
  async checkUserStatus(phone: string, country_code: string = '62') {
    const response = await this.client.post('/api/auth/check-user-status', { phone, country_code })
    return response.data
  }

  // Send OTP for existing users only
  async sendOTP(phone: string, country_code: string = '62') {
    const response = await this.client.post('/api/auth/send-otp', { phone, country_code })
    return response.data
  }

  // Register new user
  async register(credentials: RegisterCredentials) {
    const response = await this.client.post('/api/auth/register', credentials)
    return response.data
  }

  // Verify OTP and login
  async verifyOTP(phone: string, otp: string) {
    const payload = { phone, otp_code: otp }
    
    const response = await this.client.post('/api/auth/verify-otp', payload)
    
    if (response.data.success && response.data.data.token) {
      // Store token in localStorage for client-side access
      this.setStoredToken(response.data.data.token)
      
      return {
        user: response.data.data.user,
        accessToken: response.data.data.token,
        expiresAt: Date.now() + (24 * 60 * 60 * 1000) // 24 hours default
      }
    }
    
    throw new Error('OTP verification failed')
  }

  // Get user profile
  async getUser() {
    const response = await this.client.get('/api/auth/profile')
    return response.data
  }

  // Logout
  async logout() {
    try {
      await this.client.post('/api/auth/logout')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      this.clearStoredToken()
    }
  }



  // Generic API methods
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.get(url, config)
    return response.data
  }

  async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.post(url, data, config)
    return response.data
  }

  async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.put(url, data, config)
    return response.data
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.client.delete(url, config)
    return response.data
  }

  // Token management
  private setStoredToken(token: string) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('access_token', token)
    }
  }

  private getStoredToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('access_token')
    }
    return null
  }

  private clearStoredToken() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token')
    }
  }
}

// Export singleton instance
export const apiClient = new ApiClient()

// Export types
export interface LoginCredentials {
  country_code: string
  phone: string
}

export interface RegisterCredentials {
  name: string
  phone: string
  gender: string
  country_code: string
  email?: string
}

export interface OTPVerification {
  phone: string
  otp: string
}

export interface UserStatusResponse {
  success: boolean
  user_status: 'existing' | 'new'
  data: {
    user_id?: number
    name?: string
    phone: string
    email?: string
    gender?: string
    registered_at?: string
    message?: string
  }
  message: string
  next_step: string
}

export interface SendOTPResponse {
  success: boolean
  message: string
  data: {
    phone: string
    expires_in: number
    expires_at: string
    delivery_method: string
  }
  user_status: string
  next_step: string
}

export interface VerifyOTPResponse {
  success: boolean
  message: string
  data: {
    user: {
      id: number
      name: string
      phone: string
      email?: string
      gender?: string
    }
    token: string
    token_type: string
  }
}

// Events API interfaces
export interface Event {
  id: number
  title: string
  slug: string
  description: string
  featured_image?: string
  start_date: string
  end_date: string
  location: string
  documentation_desc?: string
  status: string
  requires_registration: boolean
  max_participants?: number
  current_participants: number
  registration_opens_at?: string
  registration_closes_at?: string
  created_by: number
  creator: {
    id: number
    name: string
  }
  gallery_count: number
  is_featured?: boolean
  created_at: string
  updated_at: string
}

export interface EventWithDocumentation extends Event {
  participants_count: number
  registration_status: string
  can_register: boolean
  documentation_summary: {
    total_files: number
    photos: number
    videos: number
    documents: number
  }
  has_documentation: boolean
}

export interface EventsResponse {
  success: boolean
  data: Event[]
  pagination: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

export interface FeaturedEventsResponse {
  success: boolean
  data: Event[]
}

export interface EventWithDocumentationResponse {
  success: boolean
  data: EventWithDocumentation[]
  pagination: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

// Events API methods
export const eventsApi = {
  // Get all events with filters
  async getEvents(params?: {
    status?: 'upcoming' | 'today' | 'past' | 'registration_open' | 'event_closed' | 'published'
    date_from?: string
    date_to?: string
    search?: string
    per_page?: number
    page?: number
  }): Promise<EventsResponse> {
    const queryParams = new URLSearchParams()
    if (params?.status) queryParams.append('status', params.status)
    if (params?.date_from) queryParams.append('date_from', params.date_from)
    if (params?.date_to) queryParams.append('date_to', params.date_to)
    if (params?.search) queryParams.append('search', params.search)
    if (params?.per_page) queryParams.append('per_page', params.per_page.toString())
    if (params?.page) queryParams.append('page', params.page.toString())

    const url = `/api/events${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
    return apiClient.get<EventsResponse>(url)
  },

  // Get upcoming events
  async getUpcomingEvents(): Promise<FeaturedEventsResponse> {
    return apiClient.get<FeaturedEventsResponse>('/api/events/upcoming')
  },

  // Get featured events
  async getFeaturedEvents(): Promise<FeaturedEventsResponse> {
    return apiClient.get<FeaturedEventsResponse>('/api/events/featured')
  },

  // Get events with documentation
  async getEventsWithDocumentation(params?: {
    doc_type?: 'photo' | 'video' | 'document'
    per_page?: number
    page?: number
  }): Promise<EventWithDocumentationResponse> {
    const queryParams = new URLSearchParams()
    if (params?.doc_type) queryParams.append('doc_type', params.doc_type)
    if (params?.per_page) queryParams.append('per_page', params.per_page.toString())
    if (params?.page) queryParams.append('page', params.page.toString())

    const url = `/api/events/with-documentation${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
    return apiClient.get<EventWithDocumentationResponse>(url)
  },

  // Get single event by ID
  async getEvent(id: number): Promise<{ success: boolean; data: Event }> {
    return apiClient.get<{ success: boolean; data: Event }>(`/api/events/${id}`)
  },

  // Get single event by slug
  async getEventBySlug(slug: string): Promise<{ success: boolean; data: Event }> {
    return apiClient.get<{ success: boolean; data: Event }>(`/api/events/${slug}`)
  }
}

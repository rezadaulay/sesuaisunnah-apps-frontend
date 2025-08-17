import { NextRequest, NextResponse } from 'next/server'
import { apiClient } from '@/lib/api'
import { serializeErrorMessage } from '@/lib/helper'

export async function POST(request: NextRequest) {
  try {
    const { phone, otp } = await request.json()

    if (!phone || !otp) {
      return NextResponse.json(
        { error: 'Nomor WhatsApp dan OTP diperlukan' },
        { status: 400 }
      )
    }

    // Verify OTP and login via Laravel backend
    const authResult = await apiClient.verifyOTP(phone, otp)

    // Return user data and token - frontend will handle session storage
    // Session will be stored in localStorage by the frontend

    return NextResponse.json({
      success: true,
      user: authResult.user,
      message: 'Login berhasil'
    })

  } catch (error: unknown) {
    console.error('Verify OTP error:', error)
    
    if (error && typeof error === 'object' && 'response' in error) {
      const apiError = error as { response?: { status?: number; data?: { error?: string } } }
      
                   if (apiError.response?.status === 422) {
               return NextResponse.json(
                 { error: serializeErrorMessage(error) },
                 { status: 422 }
               )
             }
      
                   if (apiError.response?.status === 404) {
               return NextResponse.json(
                 { error: serializeErrorMessage(error) },
                 { status: 404 }
               )
             }
    }

               return NextResponse.json(
             { error: serializeErrorMessage(error) },
             { status: 500 }
           )
  }
}

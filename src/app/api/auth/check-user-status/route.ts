import { NextRequest, NextResponse } from 'next/server'
import { apiClient } from '@/lib/api'
import { serializeErrorMessage } from '@/lib/helper'

export async function POST(request: NextRequest) {
  try {
    const { phone, country_code = '62' } = await request.json()

    if (!phone) {
      return NextResponse.json(
        { error: 'Nomor WhatsApp diperlukan' },
        { status: 400 }
      )
    }

    // Auto-format phone number: remove leading 0 if country code is 62
    let formattedPhone = phone;
    if (country_code === '62' && phone.startsWith('0')) {
      formattedPhone = phone.substring(1);
    }

    // Validate phone format based on country code
    let phoneRegex: RegExp
    if (country_code === '62') {
      phoneRegex = /^8[1-9][0-9]{6,9}$/ // No leading 0, no country code
    } else {
      // For other countries, just check if it's a valid number
      phoneRegex = /^[0-9]{8,15}$/
    }
    
    if (!phoneRegex.test(formattedPhone)) {
      return NextResponse.json(
        { error: 'Format nomor WhatsApp tidak valid' },
        { status: 400 }
      )
    }

    // Check user status via Laravel backend
    const userStatus = await apiClient.checkUserStatus(formattedPhone, country_code)

    return NextResponse.json(userStatus)

  } catch (error: unknown) {
    console.error('Check user status error:', error)
    
    if (error && typeof error === 'object' && 'response' in error) {
      const apiError = error as { response?: { status?: number; data?: { error?: string } } }
      
      if (apiError.response?.status === 404) {
                   return NextResponse.json(
             { error: serializeErrorMessage(error) },
             { status: 404 }
           )
      }
      
                   if (apiError.response?.status === 422) {
               return NextResponse.json(
                 { error: serializeErrorMessage(error) },
                 { status: 422 }
               )
             }
    }

               return NextResponse.json(
             { error: serializeErrorMessage(error) },
             { status: 500 }
           )
  }
}

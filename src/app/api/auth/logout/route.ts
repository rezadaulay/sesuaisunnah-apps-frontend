import { NextResponse } from 'next/server'
import { apiClient } from '@/lib/api'
import { serializeErrorMessage } from '@/lib/helper'

export async function POST() {
  try {
    // Logout from Laravel Sanctum
    await apiClient.logout()

    // Session will be cleared by frontend after successful logout

    return NextResponse.json({
      success: true,
      message: 'Logout successful'
    })

           } catch (error) {
           console.error('Logout error:', error)
           
           // Even if Laravel logout fails, frontend will handle session clearing
           // But we can still show the error message if available
           
           return NextResponse.json({
             success: true,
             message: 'Logout successful',
             error: serializeErrorMessage(error)
           })
         }
}

import { NextResponse } from 'next/server'
import { getStoredSession } from '@/lib/session'
import { serializeErrorMessage } from '@/lib/helper'

export async function GET() {
  try {
    const session = getStoredSession()

    if (!session) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    return NextResponse.json({
      success: true,
      user: session.user
    })

  } catch (error) {
    console.error('Get user error:', error)
    
    return NextResponse.json(
      { error: serializeErrorMessage(error) },
      { status: 500 }
    )
  }
}

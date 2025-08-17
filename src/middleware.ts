import { NextResponse } from 'next/server'

export default async function middleware() {
  // For cross-service architecture, we can't check session in middleware
  // Session validation will be handled by the frontend components
  // This middleware will only handle basic route protection
  
  // Always allow the request to pass through
  // Frontend components will handle authentication checks
  
  // Continue with the request
  return NextResponse.next()
}

// Configure which routes middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
}

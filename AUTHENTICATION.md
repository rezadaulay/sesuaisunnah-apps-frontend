# Sistem Autentikasi Sesuaisunnah Next.js

Dokumentasi implementasi sistem autentikasi yang terintegrasi dengan Laravel Sanctum.

## Overview

Sistem autentikasi ini menggunakan:
- **Next.js 15** dengan App Router
- **Laravel Sanctum** untuk backend authentication
- **Iron Session** untuk session management
- **Jose** untuk JWT encryption/decryption
- **Axios** untuk HTTP client

## Struktur File

```
src/
├── lib/
│   ├── session.ts          # Session management utilities
│   └── api.ts             # API client dengan Laravel Sanctum
├── contexts/
│   └── AuthContext.tsx    # React context untuk auth state
├── components/
│   └── auth/
│       ├── ProtectedRoute.tsx      # Route protection component
│       └── AuthErrorBoundary.tsx   # Error handling
├── hooks/
│   └── useApi.ts          # Custom hooks untuk API calls
├── app/
│   ├── api/auth/          # API routes untuk auth
│   │   ├── login/route.ts
│   │   ├── logout/route.ts
│   │   └── me/route.ts
│   ├── login/page.tsx     # Login page
│   └── dashboard/page.tsx # Protected dashboard
└── middleware.ts           # Route protection middleware
```

## Fitur Utama

### 1. Session Management
- Encrypted cookies dengan Jose JWT
- Automatic token refresh
- Secure cookie settings (httpOnly, secure, sameSite)

### 2. Route Protection
- Middleware untuk optimistic checks
- ProtectedRoute component untuk client-side protection
- Automatic redirects untuk unauthenticated users

### 3. Laravel Sanctum Integration
- CSRF token handling
- Bearer token authentication
- Automatic token inclusion in requests

### 4. Error Handling
- AuthErrorBoundary untuk error catching
- Automatic logout pada 401 errors
- User-friendly error messages

## Konfigurasi

### Environment Variables
```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:8000
SESSION_SECRET=your-super-secret-key
NODE_ENV=development
```

### Laravel Sanctum Setup
Pastikan Laravel backend sudah dikonfigurasi dengan:
- Sanctum middleware
- CORS configuration untuk frontend domain
- API routes untuk login/logout/user

## Penggunaan

### 1. Login
```tsx
import { useAuth } from '@/contexts/AuthContext'

function LoginForm() {
  const { login, isLoading } = useAuth()
  
  const handleSubmit = async (email: string, password: string) => {
    try {
      await login(email, password)
      // Redirect otomatis ke dashboard
    } catch (error) {
      // Handle error
    }
  }
}
```

### 2. Protected Routes
```tsx
import ProtectedRoute from '@/components/auth/ProtectedRoute'

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}
```

### 3. API Calls
```tsx
import { useApi } from '@/hooks/useApi'
import { apiClient } from '@/lib/api'

function UserProfile() {
  const { data: user, loading, execute } = useApi(apiClient.getUser)
  
  useEffect(() => {
    execute()
  }, [execute])
  
  if (loading) return <LoadingSpinner />
  return <div>{user?.name}</div>
}
```

## Security Features

1. **HTTP Only Cookies**: Session data tidak bisa diakses via JavaScript
2. **Secure Cookies**: HTTPS only di production
3. **CSRF Protection**: Menggunakan Laravel Sanctum CSRF tokens
4. **Token Expiration**: Automatic logout pada expired tokens
5. **Route Protection**: Multiple layers of authentication checks

## Middleware Configuration

Middleware berjalan pada semua routes kecuali:
- API routes
- Static files
- Image optimization files

```typescript
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
  ],
}
```

## Troubleshooting

### Common Issues

1. **CORS Errors**: Pastikan Laravel CORS dikonfigurasi dengan benar
2. **CSRF Token Issues**: Check Laravel Sanctum configuration
3. **Cookie Not Set**: Verify domain dan path settings
4. **Session Expired**: Check token expiration settings

### Debug Mode

Enable debug mode dengan set `NODE_ENV=development` untuk melihat:
- Session validation logs
- API request/response logs
- Authentication state changes

## Testing

### Manual Testing
1. Test login dengan valid credentials
2. Test protected route access
3. Test logout functionality
4. Test session persistence
5. Test error handling

### Automated Testing
```bash
npm run test        # Unit tests
npm run test:e2e    # End-to-end tests
```

## Deployment

### Production Checklist
- [ ] Set `NODE_ENV=production`
- [ ] Generate strong `SESSION_SECRET`
- [ ] Configure HTTPS
- [ ] Set proper CORS origins
- [ ] Enable rate limiting
- [ ] Monitor authentication logs

### Environment Variables
```bash
# Production
NEXT_PUBLIC_API_URL=https://api.sesuaisunnah.com
SESSION_SECRET=production-secret-key
NODE_ENV=production
```

## Maintenance

### Regular Tasks
- Monitor authentication logs
- Review session expiration settings
- Update dependencies
- Security audits

### Monitoring
- Failed login attempts
- Session creation/deletion
- API response times
- Error rates

## Support

Untuk bantuan teknis atau pertanyaan implementasi, silakan buat issue di repository atau hubungi tim development.

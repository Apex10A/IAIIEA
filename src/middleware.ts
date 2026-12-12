import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request })
  const { pathname } = request.nextUrl

  // Admin area: must be signed in with an admin account.
  if (pathname.startsWith('/admin-dashboard')) {
    if (!token || token.userType !== 'ADMIN') {
      return NextResponse.redirect(new URL('/admin-login', request.url))
    }
    return NextResponse.next()
  }

  // Members area (every sub-route): must be signed in.
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/members-dashboard/:path*', '/admin-dashboard/:path*'],
}

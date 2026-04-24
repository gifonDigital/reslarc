// proxy.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Target the admin routes
  if (pathname.startsWith('/admin')) {
    const session = request.cookies.get('admin_session');

    // 2. Redirect if the cookie is missing
    if (!session) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  // Ensure we don't intercept static files or images
  matcher: ['/admin/:path*'],
};
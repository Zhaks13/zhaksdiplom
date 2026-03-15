import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const adminAuthCookie = request.cookies.get('admin-auth');
    const { pathname } = request.nextUrl;

    // Protect all /admin routes except /admin/login
    if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
        if (!adminAuthCookie || adminAuthCookie.value !== 'true') {
            const loginUrl = new URL('/admin/login', request.url);
            return NextResponse.redirect(loginUrl);
        }
    }

    // Redirect /admin/login to /admin if already logged in
    if (pathname === '/admin/login' && adminAuthCookie && adminAuthCookie.value === 'true') {
        const adminUrl = new URL('/admin', request.url);
        return NextResponse.redirect(adminUrl);
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/admin'],
};

import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function (req) {
    const { pathname } = req.nextUrl;
    const token = (req as any).nextauth?.token;

    // Admin API routes — return JSON instead of redirect
    if (pathname.startsWith('/api/admin')) {
      if (!token) {
        return NextResponse.json(
          { code: 401, status: 'error', message: 'Unauthorized' },
          { status: 401 }
        );
      }
      const role = token?.role as string | undefined;
      if (!role || (role !== 'admin' && role !== 'superadmin')) {
        return NextResponse.json(
          { code: 403, status: 'error', message: 'Forbidden' },
          { status: 403 }
        );
      }
    }

    // Admin page routes — redirect to login
    if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/auth')) {
      const role = token?.role as string | undefined;
      if (!role || (role !== 'admin' && role !== 'superadmin')) {
        return NextResponse.redirect(new URL('/admin/auth/login', req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;
        if (pathname.startsWith('/admin/auth')) return true;
        // Let middleware function handle auth for API routes (avoid redirect)
        if (pathname.startsWith('/api/admin')) return true;
        return !!token;
      },
    },
    pages: {
      signIn: '/auth/login',
    },
  }
);

export const config = {
  matcher: [
    // Admin API routes
    '/api/admin/:path*',
    // User routes
    '/profile',
    '/profile/:path*',
    '/administrasi',
    '/administrasi/:path*',
    '/dashboard',
    '/dashboard/:path*',
    '/cv',
    '/cv/:path*',
    '/tes-sertifikasi/:path*',
    '/wawancara-persetujuan/:path*',
    '/pembekalan/:path*',
    '/kontrak/:path*',
    '/kontrak-kerja/:path*',
    '/perjalanan-asuransi/:path*',
    '/komunitas/:path*',
    '/bantuan-darurat/:path*',
    '/customer-care/:path*',
    '/repatriasi/:path*',
    '/sertifikat/:path*',
    '/notifikasi/:path*',
    // Admin routes (auth page excluded via callback)
    '/admin/:path*',
  ],
};

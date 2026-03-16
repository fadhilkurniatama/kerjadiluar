import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function (req) {
    const { pathname } = req.nextUrl;

    // If accessing admin routes without admin role, redirect to admin auth
    if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/auth') && !pathname.startsWith('/admin/api')) {
      // Token exists (middleware already checked), allow through
      return NextResponse.next();
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;

        // Admin auth page — always accessible
        if (pathname.startsWith('/admin/auth') || pathname.startsWith('/admin/api')) {
          return true;
        }

        // All other protected routes need a token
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

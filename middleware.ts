import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function (req) {
    const { pathname } = req.nextUrl;
    const token = (req as any).nextauth?.token;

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

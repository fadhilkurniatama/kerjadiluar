import { withAuth } from 'next-auth/middleware';

export default withAuth(
  function (req) {
    return;
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        return !!token;
      },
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
    // Admin routes
    '/admin/dashboard/:path*',
    '/admin/peserta/:path*',
  ],
};

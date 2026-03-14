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
    '/dashboard/:path*',
    '/peserta/:path*',
    '/lowongan/:path*',
    '/matching/:path*',
    '/rekrutmen/:path*',
    '/pelatihan/:path*',
    '/program-persiapan/:path*',
    '/tes-sertifikasi/:path*',
    '/pembekalan/:path*',
    '/wawancara/:path*',
    '/kontrak/:path*',
    '/visa/:path*',
    '/akomodasi/:path*',
    '/perjalanan/:path*',
    '/komunitas/:path*',
    '/bantuan-darurat/:path*',
    '/customer-care/:path*',
    '/repatriasi/:path*',
    '/cara-kerja/:path*',
    '/solusi-lengkap/:path*',
    '/paket/:path*',
    '/pembiayaan/:path*',
    '/laporan/:path*',
    '/pengaturan/:path*',
    '/notifikasi/:path*',
    '/audit-log/:path*',
  ],
};

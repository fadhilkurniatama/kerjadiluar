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
    '/beranda',
    '/profile',
    '/profile/:path*',
    '/administrasi',
    '/rencana-studi',
    '/rencana-studi/:path*',
    '/sekilas-ilmu/favorite',
    '/penugasan',
    '/penugasan/:path*',
    '/acara-kampus',
    '/acara-kampus/:path*',
    '/studi-ku',
    '/studi-ku/:path*',
    '/ruang-diskusi',
    '/semua-fitur',
    '/semua-fitur/:path*',
    '/penyaluran-kerja',
    '/konversi',
    '/konversi/:path*',
  ],
};

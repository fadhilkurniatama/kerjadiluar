import { TNotifikasi } from './type.d';

export const MOCK_NOTIFIKASI: TNotifikasi[] = [
  { id: 'n-1', type: 'pipeline', title: 'Dokumen Visa Disetujui', message: 'Visa SSW Anda telah disetujui. Silakan lanjut ke tahap berikutnya.', isRead: false, link: '/visa-izin-tinggal', createdAt: '2026-04-17T09:00:00Z' },
  { id: 'n-2', type: 'success', title: 'Kontrak Program Aktif', message: 'Kontrak program Anda dengan Kerjadiluar kini telah aktif.', isRead: false, link: '/kontrak', createdAt: '2026-04-15T14:30:00Z' },
  { id: 'n-3', type: 'info', title: 'Jadwal Wawancara Dikonfirmasi', message: 'Wawancara Anda dengan Fujitsu dijadwalkan 22 April 2026 pukul 10.00 WIB.', isRead: false, link: '/wawancara-persetujuan', createdAt: '2026-04-14T08:00:00Z' },
  { id: 'n-4', type: 'warning', title: 'Dokumen Belum Lengkap', message: 'Mohon lengkapi SKCK dan surat keterangan sehat sebelum 30 April.', isRead: true, link: '/profile', createdAt: '2026-04-12T11:00:00Z' },
  { id: 'n-5', type: 'success', title: 'Tes JLPT Lulus!', message: 'Selamat! Anda lulus JLPT N3 dengan skor 95.', isRead: true, link: '/tes-sertifikasi', createdAt: '2026-04-10T16:00:00Z' },
  { id: 'n-6', type: 'info', title: 'Pelatihan Baru Tersedia', message: 'Modul "Etika Bisnis Jepang" sudah bisa diakses.', isRead: true, link: '/pelatihan', createdAt: '2026-04-08T09:00:00Z' },
  { id: 'n-7', type: 'pipeline', title: 'Matching Lowongan Ditemukan', message: '3 lowongan cocok dengan profil Anda telah ditemukan.', isRead: true, link: '/matching', createdAt: '2026-04-05T10:00:00Z' },
  { id: 'n-8', type: 'success', title: 'Pembayaran Diterima', message: 'Pembayaran paket Premium sebesar Rp 2.500.000 telah terkonfirmasi.', isRead: true, link: '/pilihan-paket', createdAt: '2026-04-01T14:00:00Z' },
];

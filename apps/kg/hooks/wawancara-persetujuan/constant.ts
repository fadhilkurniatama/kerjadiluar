import { TWawancaraPersetujuanItem } from './type';

export const DUMMY_WAWANCARA_PERSETUJUAN_DATA: TWawancaraPersetujuanItem[] = [
  {
    id: 1,
    company_name: 'Toyota Motor Corporation',
    position: 'Teknisi Mesin Produksi',
    interview_date: '2026-04-10T09:00:00',
    interview_type: 'online',
    location: 'Zoom Meeting',
    status: 'scheduled',
    notes:
      'Siapkan dokumen CV, ijazah, dan sertifikat JLPT. Wawancara akan dilakukan dalam bahasa Jepang dan Indonesia.',
  },
  {
    id: 2,
    company_name: 'Samsung Electronics',
    position: 'Operator Lini Produksi',
    interview_date: '2026-04-15T10:00:00',
    interview_type: 'offline',
    location: 'Kantor BP2MI Jakarta, Jl. MT Haryono No.23',
    status: 'scheduled',
    notes:
      'Bawa dokumen asli (KTP, paspor, ijazah, sertifikat TOPIK). Datang 30 menit sebelum jadwal.',
  },
  {
    id: 3,
    company_name: 'Panasonic Holdings',
    position: 'Quality Control Inspector',
    interview_date: '2026-03-20T14:00:00',
    interview_type: 'online',
    location: 'Google Meet',
    status: 'completed',
    notes:
      'Wawancara selesai. Menunggu hasil seleksi dalam 2 minggu. Pelamar dinyatakan memenuhi kualifikasi awal.',
  },
  {
    id: 4,
    company_name: 'Hyundai Engineering',
    position: 'Welder & Fabricator',
    interview_date: '2026-03-05T11:00:00',
    interview_type: 'offline',
    location: 'Balai Latihan Kerja Bekasi',
    status: 'cancelled',
    notes:
      'Wawancara dibatalkan karena kuota posisi sudah terpenuhi. Akan dijadwalkan ulang untuk batch berikutnya.',
  },
];

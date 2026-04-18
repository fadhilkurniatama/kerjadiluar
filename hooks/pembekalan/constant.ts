import { TModulPembekalan, TChecklistItem } from './type.d';

export const MOCK_MODUL_PEMBEKALAN: TModulPembekalan[] = [
  { id: 'pb-1', title: 'Orientasi Perusahaan', description: 'Mengenal struktur, budaya kerja, dan ekspektasi perusahaan tujuan.', icon: 'Building2', progress: 100, status: 'selesai', totalMateri: 5, materiSelesai: 5 },
  { id: 'pb-2', title: 'Etika Kerja & Budaya', description: 'Memahami norma sosial dan etika kerja di Jepang dan Korea.', icon: 'Users', progress: 100, status: 'selesai', totalMateri: 4, materiSelesai: 4 },
  { id: 'pb-3', title: 'K3 & Keselamatan Kerja', description: 'Prosedur keselamatan, penanganan darurat, dan standar K3 internasional.', icon: 'Shield', progress: 40, status: 'progress', totalMateri: 5, materiSelesai: 2 },
  { id: 'pb-4', title: 'Hak & Kewajiban Pekerja', description: 'Regulasi ketenagakerjaan, hak upah, cuti, dan mekanisme komplain.', icon: 'Scale', progress: 0, status: 'terkunci', totalMateri: 4, materiSelesai: 0 },
];

export const MOCK_CHECKLIST: TChecklistItem[] = [
  { id: 'cl-1', label: 'Passport masih berlaku minimal 18 bulan', done: true },
  { id: 'cl-2', label: 'Visa telah disetujui', done: true },
  { id: 'cl-3', label: 'Tiket pesawat sudah dipesan', done: false },
  { id: 'cl-4', label: 'Akomodasi awal sudah dikonfirmasi', done: false },
  { id: 'cl-5', label: 'Asuransi perjalanan sudah aktif', done: false },
  { id: 'cl-6', label: 'Dokumen kerja telah ditandatangani', done: true },
  { id: 'cl-7', label: 'Orientasi perusahaan sudah selesai', done: false },
  { id: 'cl-8', label: 'Keluarga sudah mendapat informasi keberangkatan', done: false },
  { id: 'cl-9', label: 'Dana cadangan tersedia (min. 3 bulan gaji)', done: false },
  { id: 'cl-10', label: 'Nomor darurat lokal sudah disimpan', done: false },
];

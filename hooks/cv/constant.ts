import { TCvFile, TPortofolio } from './type.d';

export const MOCK_CV: TCvFile = {
  filename: 'CV-Ahmad-Rizki-Pratama.pdf',
  uploadedAt: '2026-03-20',
  sizeKb: 384,
};

export const MOCK_PORTOFOLIO: TPortofolio[] = [
  { id: 'p-1', judul: 'Aplikasi Manajemen Inventori', deskripsi: 'Sistem manajemen stok berbasis web untuk UMKM lokal.', link: 'https://github.com/user/inventori' },
  { id: 'p-2', judul: 'Dashboard Analitik Penjualan', deskripsi: 'Dashboard real-time dengan chart dan filter tanggal.', link: '' },
];

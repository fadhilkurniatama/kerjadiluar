import { TSertifikat } from './type.d';

export const MOCK_SERTIFIKAT: TSertifikat[] = [
  { id: 's-1', nama: 'Pelatihan Bahasa Jepang N3', tipe: 'pelatihan', issuer: 'Kerjadiluar Language Center', tanggal: '2026-01-20', downloadUrl: '/sertifikat/bahasa-jepang.pdf' },
  { id: 's-2', nama: 'Pelatihan Budaya Jepang', tipe: 'pelatihan', issuer: 'Kerjadiluar', tanggal: '2026-02-05', downloadUrl: '/sertifikat/budaya-jepang.pdf' },
  { id: 's-3', nama: 'JLPT N3', tipe: 'tes', issuer: 'Japan Foundation', tanggal: '2026-02-10', downloadUrl: '/sertifikat/jlpt-n3.pdf' },
  { id: 's-4', nama: 'Tes Kompetensi Teknis Manufaktur', tipe: 'tes', issuer: 'BNSP', tanggal: '2026-02-25', downloadUrl: '/sertifikat/tes-teknis.pdf' },
  { id: 's-5', nama: 'Pembekalan Keberangkatan', tipe: 'pembekalan', issuer: 'Kerjadiluar', tanggal: '2026-03-15', downloadUrl: '/sertifikat/pembekalan.pdf' },
  { id: 's-6', nama: 'Pengalaman Kerja — Fujitsu Manufacturing', tipe: 'pengalaman-kerja', issuer: 'Fujitsu Manufacturing Japan', tanggal: '2029-05-31', downloadUrl: '/sertifikat/pengalaman-kerja.pdf' },
];

export const TIPE_LABELS: Record<string, string> = {
  pelatihan: 'Pelatihan',
  tes: 'Tes',
  pembekalan: 'Pembekalan',
  'pengalaman-kerja': 'Pengalaman Kerja',
};

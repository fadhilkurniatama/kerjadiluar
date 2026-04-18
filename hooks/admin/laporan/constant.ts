import { TLaporanType, TLaporanResult } from './type.d';

export const LAPORAN_LABELS: Record<TLaporanType, string> = {
  peserta: 'Laporan Peserta',
  lowongan: 'Laporan Lowongan',
  visa: 'Laporan Visa',
  kontrak: 'Laporan Kontrak',
  keuangan: 'Laporan Keuangan',
};

export const MOCK_LAPORAN_DATA: Record<TLaporanType, TLaporanResult> = {
  peserta: {
    type: 'peserta',
    headers: ['Nama', 'Email', 'Negara', 'Paket', 'Pipeline Step', 'Status', 'Tanggal Daftar'],
    rows: [
      { Nama: 'Ahmad Rizki Pratama', Email: 'ahmad.rizki@email.com', Negara: 'Jepang', Paket: 'Premium', 'Pipeline Step': 5, Status: 'Aktif', 'Tanggal Daftar': '2026-01-10' },
      { Nama: 'Siti Nurhaliza', Email: 'siti.nur@email.com', Negara: 'Korea', Paket: 'Basic', 'Pipeline Step': 2, Status: 'Aktif', 'Tanggal Daftar': '2026-02-15' },
      { Nama: 'Budi Santoso', Email: 'budi.santoso@email.com', Negara: 'Jepang', Paket: 'Starter', 'Pipeline Step': 3, Status: 'Aktif', 'Tanggal Daftar': '2026-02-20' },
      { Nama: 'Dewi Rahayu', Email: 'dewi.rahayu@email.com', Negara: 'Korea', Paket: 'Premium', 'Pipeline Step': 9, Status: 'Aktif', 'Tanggal Daftar': '2026-01-05' },
      { Nama: 'Eko Prasetyo', Email: 'eko.prasetyo@email.com', Negara: 'Jepang', Paket: 'Basic', 'Pipeline Step': 4, Status: 'Aktif', 'Tanggal Daftar': '2026-03-01' },
    ],
    generatedAt: '',
  },
  lowongan: {
    type: 'lowongan',
    headers: ['Judul', 'Perusahaan', 'Negara', 'Tipe', 'Gaji', 'Pelamar', 'Status', 'Deadline'],
    rows: [
      { Judul: 'Software Engineer', Perusahaan: 'Fujitsu Ltd', Negara: 'Jepang', Tipe: 'Full-time', Gaji: '300.000 JPY', Pelamar: 12, Status: 'Terbuka', Deadline: '2026-05-30' },
      { Judul: 'Customer Service', Perusahaan: 'Samsung Electronics', Negara: 'Korea', Tipe: 'Contract', Gaji: '2.500.000 KRW', Pelamar: 8, Status: 'Terbuka', Deadline: '2026-06-15' },
      { Judul: 'Factory Operator', Perusahaan: 'Toyota Manufacturing', Negara: 'Jepang', Tipe: 'Contract', Gaji: '250.000 JPY', Pelamar: 20, Status: 'Tutup', Deadline: '2026-04-01' },
    ],
    generatedAt: '',
  },
  visa: {
    type: 'visa',
    headers: ['Peserta', 'Negara', 'Tipe Visa', 'Status', 'Tanggal Pengajuan', 'Tanggal Selesai'],
    rows: [
      { Peserta: 'Ahmad Rizki Pratama', Negara: 'Jepang', 'Tipe Visa': 'Specified Skilled Worker', Status: 'Approved', 'Tanggal Pengajuan': '2026-03-01', 'Tanggal Selesai': '2026-04-01' },
      { Peserta: 'Siti Nurhaliza', Negara: 'Korea', 'Tipe Visa': 'E-9 Non-Professional', Status: 'In Process', 'Tanggal Pengajuan': '2026-04-01', 'Tanggal Selesai': '-' },
      { Peserta: 'Fatimah Zahra', Negara: 'Jepang', 'Tipe Visa': 'Specified Skilled Worker', Status: 'Approved', 'Tanggal Pengajuan': '2026-02-15', 'Tanggal Selesai': '2026-03-20' },
    ],
    generatedAt: '',
  },
  kontrak: {
    type: 'kontrak',
    headers: ['Peserta', 'Perusahaan', 'Tipe', 'Posisi', 'Tanggal Mulai', 'Tanggal Selesai', 'Status'],
    rows: [
      { Peserta: 'Fatimah Zahra', Perusahaan: 'Tokyo Medical Center', Tipe: 'Kerja LN', Posisi: 'Nurse', 'Tanggal Mulai': '2024-05-01', 'Tanggal Selesai': '2026-05-30', Status: 'Aktif' },
      { Peserta: 'Ivan Setiawan', Perusahaan: 'Hyundai Heavy Industries', Tipe: 'Kerja LN', Posisi: 'Welder', 'Tanggal Mulai': '2024-05-01', 'Tanggal Selesai': '2026-04-30', Status: 'Selesai' },
      { Peserta: 'Ahmad Rizki Pratama', Perusahaan: 'Kerjadiluar Platform', Tipe: 'Program', Posisi: '-', 'Tanggal Mulai': '2026-02-01', 'Tanggal Selesai': '2026-08-01', Status: 'Aktif' },
    ],
    generatedAt: '',
  },
  keuangan: {
    type: 'keuangan',
    headers: ['Peserta', 'Paket', 'Jumlah', 'Metode', 'Status', 'Tanggal'],
    rows: [
      { Peserta: 'Ahmad Rizki Pratama', Paket: 'Premium', Jumlah: 'Rp 2.500.000', Metode: 'Transfer Bank', Status: 'Lunas', Tanggal: '2026-01-11' },
      { Peserta: 'Siti Nurhaliza', Paket: 'Basic', Jumlah: 'Rp 1.200.000', Metode: 'QRIS', Status: 'Lunas', Tanggal: '2026-02-16' },
      { Peserta: 'Dewi Rahayu', Paket: 'Premium', Jumlah: 'Rp 2.500.000', Metode: 'Transfer Bank', Status: 'Lunas', Tanggal: '2026-01-06' },
      { Peserta: 'Eko Prasetyo', Paket: 'Basic', Jumlah: 'Rp 1.200.000', Metode: 'QRIS', Status: 'Pending', Tanggal: '2026-03-02' },
    ],
    generatedAt: '',
  },
};

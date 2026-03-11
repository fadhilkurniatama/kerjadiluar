import { TPilihanPaketItem } from './type';

export const DUMMY_PILIHAN_PAKET_DATA: TPilihanPaketItem[] = [
  {
    id: '1',
    name: 'Paket Dasar',
    description:
      'Paket entry-level untuk Anda yang baru memulai persiapan kerja di luar negeri. Cocok untuk yang ingin memahami proses dan persyaratan dasar.',
    price: 'Rp 2.500.000',
    features: [
      'Konsultasi awal kebutuhan kerja luar negeri',
      'Akses materi belajar bahasa dasar (Jepang/Korea)',
      'Panduan lengkap persyaratan dokumen',
      'Grup komunitas peserta program',
      'Sertifikat keikutsertaan program',
    ],
    is_popular: false,
    duration: '3 bulan',
  },
  {
    id: '2',
    name: 'Paket Reguler',
    description:
      'Paket lengkap dengan pelatihan bahasa intensif dan bimbingan dokumen. Pilihan terbaik untuk persiapan yang lebih matang sebelum berangkat kerja.',
    price: 'Rp 7.500.000',
    features: [
      'Semua fitur Paket Dasar',
      'Kursus bahasa intensif (JLPT N4 atau TOPIK Level 2)',
      'Bimbingan pengurusan visa dan dokumen',
      'Pelatihan budaya dan etika kerja',
      'Simulasi wawancara kerja',
      'Akses video pembelajaran premium',
      'Pendampingan hingga keberangkatan',
    ],
    is_popular: true,
    duration: '6 bulan',
  },
  {
    id: '3',
    name: 'Paket Premium',
    description:
      'Paket all-in-one dari persiapan hingga penempatan kerja. Termasuk pelatihan teknis, bahasa, dan jaminan penempatan di perusahaan mitra.',
    price: 'Rp 15.000.000',
    features: [
      'Semua fitur Paket Reguler',
      'Kursus bahasa level lanjut (JLPT N3 atau TOPIK Level 3)',
      'Pelatihan keterampilan teknis sesuai bidang',
      'Jaminan penempatan kerja di perusahaan mitra',
      'Asuransi perjalanan dan kesehatan tahun pertama',
      'Pendampingan 6 bulan setelah penempatan',
      'Bantuan akomodasi awal di negara tujuan',
      'Layanan darurat 24/7 selama di luar negeri',
    ],
    is_popular: false,
    duration: '12 bulan',
  },
  {
    id: '4',
    name: 'Paket Perusahaan',
    description:
      'Paket khusus untuk perusahaan atau lembaga yang ingin mengirimkan karyawan atau peserta dalam jumlah banyak dengan harga khusus dan program kustom.',
    price: 'Hubungi Kami',
    features: [
      'Program kustom sesuai kebutuhan perusahaan',
      'Pelatihan bahasa dan teknis untuk grup',
      'Pengurusan dokumen dan visa secara kolektif',
      'Dedicated account manager',
      'Laporan progress berkala',
      'Diskon khusus untuk pengiriman lebih dari 10 orang',
      'Kontrak kerjasama jangka panjang',
    ],
    is_popular: false,
    duration: 'Fleksibel',
  },
];

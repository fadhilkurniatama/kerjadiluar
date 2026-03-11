import { TLowonganDiluarItem } from './type';

export const DUMMY_LOWONGAN_DILUAR_DATA: TLowonganDiluarItem[] = [
  {
    id: '1',
    title: 'Operator Mesin CNC',
    company: 'Toyota Motor Corporation',
    location: 'Jepang',
    salary: '¥180.000 - ¥250.000/bulan',
    type: 'full-time',
    status: 'open',
    description:
      'Dibutuhkan operator mesin CNC berpengalaman untuk bekerja di pabrik manufaktur Toyota di Aichi, Jepang. Kandidat akan bertanggung jawab mengoperasikan dan memelihara mesin CNC untuk produksi komponen otomotif.',
    requirements: [
      'Minimal lulusan SMK jurusan Teknik Mesin',
      'Pengalaman minimal 2 tahun sebagai operator CNC',
      'Memiliki sertifikat JLPT N4 atau setara',
      'Sehat jasmani dan rohani',
      'Usia maksimal 35 tahun',
    ],
    created_at: '2026-02-15',
  },
  {
    id: '2',
    title: 'Perawat Lansia (Kaigo)',
    company: 'Sakura Care Home',
    location: 'Jepang',
    salary: '¥200.000 - ¥280.000/bulan',
    type: 'full-time',
    status: 'open',
    description:
      'Lowongan perawat lansia (kaigoshi) untuk fasilitas perawatan di Osaka, Jepang. Pekerjaan meliputi perawatan harian, pendampingan aktivitas, dan dukungan kesehatan bagi penghuni panti.',
    requirements: [
      'Lulusan D3/S1 Keperawatan atau setara',
      'Memiliki sertifikat JLPT N3 atau lebih tinggi',
      'Bersedia mengikuti pelatihan kaigo selama 3 bulan',
      'Memiliki empati tinggi dan sabar',
      'Usia maksimal 30 tahun',
    ],
    created_at: '2026-02-10',
  },
  {
    id: '3',
    title: 'Teknisi Las (Welder)',
    company: 'Hyundai Heavy Industries',
    location: 'Korea',
    salary: '₩2.500.000 - ₩3.200.000/bulan',
    type: 'contract',
    status: 'open',
    description:
      'Diperlukan teknisi las bersertifikat untuk proyek pembangunan kapal di galangan Hyundai Heavy Industries, Ulsan, Korea Selatan. Kontrak kerja selama 2 tahun dengan kemungkinan perpanjangan.',
    requirements: [
      'Minimal lulusan SMK jurusan Teknik Pengelasan',
      'Memiliki sertifikat las 3G/4G',
      'Pengalaman minimal 3 tahun di bidang pengelasan',
      'Memiliki sertifikat TOPIK Level 2 atau sedang dalam proses belajar',
      'Bersedia ditempatkan di Ulsan, Korea Selatan',
    ],
    created_at: '2026-02-05',
  },
  {
    id: '4',
    title: 'Pekerja Pertanian Musiman',
    company: 'Hokkaido Agricultural Cooperative',
    location: 'Jepang',
    salary: '¥150.000 - ¥200.000/bulan',
    type: 'contract',
    status: 'closed',
    description:
      'Lowongan pekerja pertanian musiman di Hokkaido, Jepang. Pekerjaan meliputi penanaman, perawatan, dan panen hasil pertanian seperti sayuran dan buah-buahan selama musim tanam.',
    requirements: [
      'Minimal lulusan SMA/sederajat',
      'Memiliki pengalaman di bidang pertanian lebih diutamakan',
      'Mampu bekerja di luar ruangan dalam berbagai kondisi cuaca',
      'Memiliki sertifikat JLPT N5 atau sedang belajar bahasa Jepang',
      'Sehat jasmani, tidak memiliki riwayat penyakit kronis',
    ],
    created_at: '2026-01-20',
  },
];

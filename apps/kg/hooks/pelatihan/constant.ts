import { TPelatihanItem } from './type';

export const DUMMY_PELATIHAN_DATA: TPelatihanItem[] = [
  {
    id: 1,
    name: 'Bahasa Jepang Dasar (JLPT N5-N4)',
    description:
      'Kursus bahasa Jepang intensif untuk pemula hingga level dasar. Mencakup huruf Hiragana, Katakana, Kanji dasar, tata bahasa, dan percakapan sehari-hari yang dibutuhkan untuk bekerja di Jepang.',
    category: 'bahasa',
    duration: '3 bulan (120 jam)',
    schedule: 'Senin - Jumat, 09:00 - 12:00 WIB',
    instructor: 'Tanaka Sensei & Tim Pengajar',
    capacity: 30,
    enrolled: 24,
    thumbnail: '/images/pelatihan/bahasa-jepang-dasar.jpg',
    is_free: true,
  },
  {
    id: 2,
    name: 'Pelatihan Teknis Manufaktur & Pengelasan',
    description:
      'Program pelatihan teknis di bidang manufaktur dan pengelasan sesuai standar industri Jepang dan Korea. Peserta akan mendapatkan sertifikat kompetensi yang diakui secara internasional.',
    category: 'teknis',
    duration: '2 bulan (80 jam)',
    schedule: 'Senin - Jumat, 13:00 - 16:00 WIB',
    instructor: 'Ir. Bambang Suryadi, M.T.',
    capacity: 20,
    enrolled: 18,
    thumbnail: '/images/pelatihan/teknis-manufaktur.jpg',
    is_free: false,
  },
  {
    id: 3,
    name: 'Bahasa Korea Dasar (TOPIK Level 1-2)',
    description:
      'Kursus bahasa Korea untuk pemula. Materi meliputi Hangeul, kosakata dasar, tata bahasa Korea, serta percakapan praktis yang dibutuhkan di lingkungan kerja Korea Selatan.',
    category: 'bahasa',
    duration: '3 bulan (120 jam)',
    schedule: 'Senin - Jumat, 09:00 - 12:00 WIB',
    instructor: 'Kim Seongsaengnim & Tim Pengajar',
    capacity: 30,
    enrolled: 27,
    thumbnail: '/images/pelatihan/bahasa-korea-dasar.jpg',
    is_free: true,
  },
  {
    id: 4,
    name: 'Orientasi Budaya Jepang & Korea',
    description:
      'Program orientasi budaya kerja dan kehidupan sehari-hari di Jepang dan Korea. Mencakup etika kerja, tata krama, adat istiadat, serta tips adaptasi untuk pekerja Indonesia di luar negeri.',
    category: 'budaya',
    duration: '1 bulan (40 jam)',
    schedule: 'Sabtu - Minggu, 09:00 - 13:00 WIB',
    instructor: 'Dr. Siti Nurhaliza, M.A.',
    capacity: 40,
    enrolled: 15,
    thumbnail: '/images/pelatihan/orientasi-budaya.jpg',
    is_free: true,
  },
];

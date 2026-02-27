import { TProgramPersiapanItem } from './type';

export const DUMMY_PROGRAM_PERSIAPAN_DATA: TProgramPersiapanItem[] = [
  {
    id: '1',
    name: 'Kursus Bahasa Jepang JLPT N4',
    description:
      'Program intensif bahasa Jepang untuk mempersiapkan ujian JLPT N4. Mencakup kanji, tata bahasa, kosakata, dan percakapan sehari-hari yang dibutuhkan untuk bekerja di Jepang.',
    duration: '6 bulan',
    category: 'bahasa',
    level: 'beginner',
    thumbnail: '/images/program/bahasa-jepang-n4.jpg',
    total_modules: 24,
    is_free: false,
  },
  {
    id: '2',
    name: 'Pelatihan Teknis Mesin CNC Dasar',
    description:
      'Pelatihan dasar pengoperasian mesin CNC meliputi pemrograman G-code, pengaturan mesin, dan teknik pemesinan presisi sesuai standar industri Jepang dan Korea.',
    duration: '3 bulan',
    category: 'teknis',
    level: 'intermediate',
    thumbnail: '/images/program/teknis-cnc.jpg',
    total_modules: 12,
    is_free: false,
  },
  {
    id: '3',
    name: 'Kursus Bahasa Korea TOPIK Level 2',
    description:
      'Program pembelajaran bahasa Korea untuk mencapai kemampuan TOPIK Level 2. Materi mencakup hangeul, percakapan dasar, tata bahasa, dan budaya kerja Korea.',
    duration: '4 bulan',
    category: 'bahasa',
    level: 'beginner',
    thumbnail: '/images/program/bahasa-korea-topik2.jpg',
    total_modules: 16,
    is_free: true,
  },
  {
    id: '4',
    name: 'Pelatihan Soft Skill: Adaptasi Budaya Kerja',
    description:
      'Program pelatihan soft skill untuk memahami dan beradaptasi dengan budaya kerja di Jepang dan Korea. Meliputi etika kerja, komunikasi antarbudaya, dan tata krama profesional.',
    duration: '1 bulan',
    category: 'softskill',
    level: 'beginner',
    thumbnail: '/images/program/softskill-budaya.jpg',
    total_modules: 8,
    is_free: true,
  },
];

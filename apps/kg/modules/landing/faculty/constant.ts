import { PenTool } from 'lucide-react';
import Card1 from './assets/card-1.png';
import Card2 from './assets/card-2.png';
// import Card3 from './assets/card-3.png';
import { TContentCardFaculty } from '@kampus-gratis/apps/kg/components/landing-page/card-faculty/types';

export const ContentCardFaculty: TContentCardFaculty = {
  jepang: {
    descriptionMain:
      'Persiapkan dirimu menghadapi ujian JLPT (Japanese-Language Proficiency Test) dengan metode belajar yang terstruktur dan intensif. Cocok untuk kamu yang ingin lanjut studi, kerja, atau tinggal di Jepang.',
    cards: [
      {
        icon: PenTool,
        title: 'JLPT Preparation',
        src: Card1,
        subtitle: 'Persiapan JLPT semua level',
        description:
          'Kelas komprehensif dari level N5 hingga N1. Materi disesuaikan dengan kisi-kisi JLPT terbaru, dengan tambahan praktik percakapan dan penulisan.',
        highlights: [
          'Pengajar native & bilingual expert',
          'Kurikulum interaktif berbasis JLPT resmi',
          'Kelas online & offline (bisa hybrid)',
          'Latihan soal & simulasi tes rutin',
          'Sertifikat pelatihan resmi',
        ],
        target:
          'Mahasiswa & lulusan baru yang ingin menempuh JLPT atau bekerja di Jepang',
        ctaLabel1: 'Daftar Sekarang',
        ctaLabel2: 'Konsultasi Gratis',
        major: ['Jepang'],
      },
      {
        icon: PenTool,
        title: 'Bahasa Jepang Sehari-hari',
        src: Card2,
        subtitle: 'Praktik komunikasi pemula hingga menengah',
        description:
          'Belajar percakapan dasar untuk keperluan sehari-hari di Jepang, cocok untuk traveler, calon pekerja magang, pelajar, wisatawan, dan pemula.',
        highlights: [
          'Dialog praktis & simulasi situasi nyata',
          'Pengajar bersertifikat',
          'Materi ringan & aplikatif',
          'Tersedia kelas akhir pekan',
          'Fokus percakapan sehari-hari',
        ],
        target:
          'Pemula, traveler, dan pekerja yang akan tinggal sementara di Jepang',
        ctaLabel1: 'Gabung Sekarang',
        ctaLabel2: 'Konsultasi Gratis',
        major: ['Jepang'],
      },
    ],
  },

  korea: {
    descriptionMain:
      'Program intensif Bahasa Korea untuk persiapan TOPIK dan komunikasi sehari-hari. Sangat cocok untuk kamu yang ingin studi, kerja, atau tinggal di Korea Selatan.',
    cards: [
      {
        icon: PenTool,
        title: 'TOPIK Preparation',
        src: Card1,
        subtitle: 'Persiapan ujian TOPIK level 1–6',
        description:
          'Program belajar Bahasa Korea dari dasar hingga mahir, disesuaikan dengan kurikulum TOPIK terkini.',
        highlights: [
          'Pengajar native Korea & bilingual',
          'Latihan soal & pembahasan TOPIK',
          'Kelas hybrid (online & offline)',
          'Simulasi tes & evaluasi berkala',
          'Sertifikat resmi pelatihan',
        ],
        target:
          'Pelajar, mahasiswa, atau profesional yang ingin melanjutkan studi atau bekerja di Korea',
        ctaLabel1: 'Daftar Sekarang',
        ctaLabel2: 'Konsultasi Gratis',
        major: ['Korea'],
      },
    ],
  },
};

//kerjadiluar fix
// export const ContentCardFaculty = [
//   {
//     icon: PenTool,
//     title: 'Coba',
//     src: Card1,
//     subtitle: 'Persiapan JLPT semua level',
//     description:
//       'Kelas komprehensif dari level N5 hingga N1. Materi disesuaikan dengan kisi-kisi JLPT terbaru, dengan tambahan praktik percakapan dan penulisan.',
//     highlights: [
//       'Pengajar native & bilingual expert',
//       'Kurikulum interaktif berbasis JLPT resmi',
//       'Kelas online & offline (bisa hybrid)',
//       'Latihan soal & simulasi tes rutin',
//       'Sertifikat pelatihan resmi',
//     ],
//     target:
//       'Mahasiswa & lulusan baru yang ingin menempuh JLPT atau bekerja di Jepang',
//     ctaLabel1: 'Daftar Sekarang',
//     ctaLabel2: 'Konsultasi Gratis',
//     major: ['Jepang'],
//   },
//   {
//     icon: PenTool,
//     title: 'JLPT Preparation',
//     src: Card1,
//     subtitle: 'Persiapan JLPT semua level',
//     description:
//       'Kelas komprehensif dari level N5 hingga N1. Materi disesuaikan dengan kisi-kisi JLPT terbaru, dengan tambahan praktik percakapan dan penulisan.',
//     highlights: [
//       'Pengajar native & bilingual expert',
//       'Kurikulum interaktif berbasis JLPT resmi',
//       'Kelas online & offline (bisa hybrid)',
//       'Latihan soal & simulasi tes rutin',
//       'Sertifikat pelatihan resmi',
//     ],
//     target:
//       'Mahasiswa & lulusan baru yang ingin menempuh JLPT atau bekerja di Jepang',
//     ctaLabel1: 'Daftar Sekarang',
//     ctaLabel2: 'Konsultasi Gratis',
//     major: ['Jepang'],
//   },
// ];

// export const ContentCardFaculty = [
//   {
//     icon: TrendingUp,
//     title: 'Ilmu Pengetahuan Alam (IPA)',
//     src: Card1,
//     major: ['Biologi', 'Fisika', 'Kimia'],
//   },
//   {
//     icon: PenTool,
//     title: 'Ilmu Pengetahuan Sosial (IPS)',
//     src: Card2,
//     major: ['Ekonomi', 'Geografi', 'Sosiologi'],
//   },
//   {
//     icon: Laptop,
//     title: 'Teknologi Digital',
//     src: Card3,
//     major: [
//       'Teknologi BlockChain, AI & Data Science',
//       'Teknologi Virtual Reality & Game',
//       'Teknologi Internet of Things & Cyber Security',
//     ],
//   },
// ];

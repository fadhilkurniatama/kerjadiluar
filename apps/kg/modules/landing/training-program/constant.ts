import { TChoiceTrainingCardProps } from '@kampus-gratis/apps/kg/components/landing-page/card-program/types';
import Card1 from './assets/training-program-card-1.png';
import Card2 from './assets/training-program-card-2.png';
import Card3 from './assets/training-program-card-3.png';
import Card4 from './assets/training-program-card-4.png';

export const ContentCardTraining: Array<TChoiceTrainingCardProps> = [
  {
    title: 'Program Lulus Sertifikasi Bahasa (JLPT Certificate)',
    src: Card1,
    description: [
      'Persiapan intensif untuk lulus JLPT, lengkap dengan materi, latihan soal, dan strategi menghadapi ujian bahasa Jepang sesuai level yang dibutuhkan.',
    ],
  },
  {
    title: 'Working in Japan & Profesional Business Attitude',
    src: Card2,
    description: [
      'Latihan etika kerja, budaya profesional, dan cara bersikap yang sesuai dengan lingkungan kerja di Jepang agar kamu cepat beradaptasi.',
    ],
  },
  {
    title: 'Persiapan Interview, Mentoring Pembuatan CV',
    src: Card3,
    description: [
      'Belajar membuat CV profesional dan latihan wawancara kerja dengan pendekatan langsung agar kamu lebih siap saat seleksi kerja.',
    ],
  },
  {
    title: 'Pengembangan Keahlian, Portofolio, Tempat Magang',
    src: Card4,
    description: [
      'Tingkatkan kemampuan teknismu, susun portofolio terbaik, dan ikuti program magang untuk pengalaman kerja nyata sebelum masuk ke dunia profesional.',
    ],
  },
];

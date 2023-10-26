import { TChoiceProgramCardProps } from '../../../components/landing-page/card-program/types';
import Card1 from './assets/program-card-1.png';
import Card2 from './assets/program-card-2.png';
import Card3 from './assets/program-card-3.png';
import Card4 from './assets/program-card-4.png';

export const ContentCardProgram: Array<TChoiceProgramCardProps> = [
  {
    title: 'Kampus Gratis',
    tag: '12 Program Studi',
    src: Card1,
    link: '/',
  },
  {
    title: 'Pelatihan',
    tag: 'Sertifikasi Pelatihan',
    src: Card2,
    link: '/pelatihan',
  },
  {
    title: 'Kampus Gratis Magang',
    tag: 'Sertifikasi Kerja',
    src: Card3,
    link: '/magang',
  },
  {
    title: 'Kampus Gratis Partime',
    tag: '100+ Mitra Terhubung',
    src: Card4,
    link: '/partime',
  },
];

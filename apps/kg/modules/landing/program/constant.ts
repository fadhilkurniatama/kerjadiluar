import { TChoiceProgramCardProps } from '../../../components/landing-page/card-program/types';
import Card1 from './assets/program-card-1.jpg';
import Card2 from './assets/program-card-2.png';
import Card3 from './assets/program-card-3.png';
import Card4 from './assets/program-card-4.jpg';

export const ContentCardProgram: Array<TChoiceProgramCardProps> = [
  {
    title: 'Kuliah',
    tag: '7 Program Studi',
    src: Card1,
    link: '/rencana-studi',
  },
  {
    title: 'Bootcamp & Pelatihan',
    tag: 'Sertifikasi Bootcamp',
    src: Card2,
    link: '/bootcamp',
  },
  {
    title: 'Magang',
    tag: 'Sertifikasi Kerja',
    src: Card3,
    link: '/magang',
  },
  {
    title: 'Magang Kerja Part Time',
    tag: '3 Mitra Terhubung (MI, MPI, Barnella)',
    src: Card4,
    link: '/partime',
  },
];

export const ITProgram = [
  'UI/UX',
  'Web programming',
  'Data science',
  'Back End',
  'Flutter Apps Programming',
  'Data Analyst',
  'Artificial Intelligence',
  'Quality Assurance',
];

export const ManagementProgram = [
  'Digital Marketing, E-Commerce & Social Media Selling',
  'Event Management & sponsorship',
  'Project Management Officer',
];

export const ContentProgram = [
  'Script writing & Story Boarding for Video Learning',
  'Penyutradaraan dan Online Broadcasting',
  'Video Editing dan Animation',
  '3D Desainer',
];

export const VirtualProgram = ['Virtual reality', 'Game Development'];

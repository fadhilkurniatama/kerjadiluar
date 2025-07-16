import { TChoiceTrainingCardProps } from '@kampus-gratis/apps/kg/components/landing-page/card-program/types';
import Card1 from './assets/program-card-1.jpg';
import Card2 from './assets/program-card-2.png';
import Card3 from './assets/program-card-3.png';
import Card4 from './assets/program-card-4.jpg';

export const ContentCardProgram: Array<TChoiceTrainingCardProps> = [
  {
    title: 'Pekerjaan Rumah Tangga',
    tag: '',
    src: Card1,
    slug: '/syarat-prt',
    description: [
      'Negara: Hong Kong, Singapura, Taiwan',
      'Tugas: Membersihkan rumah, memasak, merawat anak/lansia',
      'Gaji: Rp8-9 juta/bulan',
      'Benefit: Akomodasi & makan ditanggung',
    ],
  },
  {
    title: 'Perawatan Lansia',
    tag: '',
    src: Card2,
    slug: '/perawatan-lansia',
    description: [
      'Negara: Jepang, Jerman, Kanada',
      'Tugas: Merawat lansia, bantu aktivitas sehari-hari',
      'Gaji: Rp9-15 juta/bulan',
      'Benefit: Akomodasi & bonus tahunan',
    ],
  },
  {
    title: 'Industri Lainnya',
    tag: '',
    src: Card3,
    slug: '/lowongan-lainnya',
    description: [
      'Pabrik Makanan Korea Selatan',
      'Perhotelan (Timur Tengah)',
      'Konstruksi (Malaysia)',
    ],
  },

  // {
  //   title: 'Paket C (Setara SMA)',
  //   tag: '6 Program Studi',
  //   src: Card1,
  //   slug: '/administrasi',
  // },
  // {
  //   title: 'Tes Minat & Bakat',
  //   tag: 'Sertifikasi Bootcamp',
  //   src: Card2,
  //   slug: '/tes-minat-bakat',
  // },
  // {
  //   title: 'Tes Kepemimpinan',
  //   tag: 'Sertifikasi Bootcamp',
  //   src: Card3,
  //   slug: '/tes-minat-bakat',
  // },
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

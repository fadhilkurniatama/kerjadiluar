import { TChoiceCareerCardProps } from '@kampus-gratis/apps/kg/components/landing-page/card-career/types';
import Logo1 from './assets/career-company-logo-1.png';
import Logo2 from './assets/career-company-logo-2.png';

export const ContentCardCareers: TChoiceCareerCardProps[] = [
  {
    title: 'Civil Engineer',
    salary: 'Rp 45 jt–60 jt',
    companyLogo: Logo1,
    company: 'PT. Ent',
    location: 'Jepang',
    requirements: [
      'Perusahaan Premium',
      'Penuh Waktu',
      'Minimal (D3/S1)',
      '1-3 tahun',
      'JLPT N3',
    ],
    tags: ['HOT', '📋 Aktif Merekrut'],
    postedTime: '7 hari yang lalu',
  },
  {
    title: 'Supir Truk',
    salary: 'Rp 40 jt',
    companyLogo: Logo2,
    company: 'PT. Do',
    location: 'Jepang',
    requirements: [
      'Perusahaan Premium',
      'Penuh Waktu',
      'Minimal SMA/SMK',
      '1-3 tahun',
      'SIM B1/B2',
      'JLPT N4',
    ],
    tags: ['HOT', '📋 Aktif Merekrut'],
    postedTime: '2 hari yang lalu',
  },
];

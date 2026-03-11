import { TChoiceDukunganCardProps } from '@kampus-gratis/apps/kg/components/landing-page/card-dukungan/types';
import Card1 from './assets/layanan-dukungan-arrow-1.png';
import Card2 from './assets/layanan-dukungan-arrow-2.png';
import Card3 from './assets/layanan-dukungan-arrow-3.png';
import Card4 from './assets/layanan-dukungan-arrow-4.png';
import Card5 from './assets/layanan-dukungan-arrow-5.png';
import Card6 from './assets/layanan-dukungan-arrow-6.png';
import Card7 from './assets/layanan-dukungan-arrow-7.png';

export const ContentCardDukungan: Array<TChoiceDukunganCardProps> = [
  {
    title: 'Rekrutmen & Kerjasama',
    link: '/rekrutmen-kerjasama',
    description: [
      {
        text: 'Lowongan Kerja di perusahaan Jepang & Korea yang telah terdaftar dan tersertifikasi.',
        icon: Card1,
      },
      {
        text: 'Pencocokan kerja berbasis AI untuk menemukan kecocokan terbaik antara kandidat dan perusahaan.',
        icon: Card2,
      },
      {
        text: 'Bermitra dengan universitas, LPK dan Lembaga kursus (Online & Offline), Sebagai tempat rekrutmen & pengembangan keahlian.',
        icon: Card3,
      },
    ],
    buttonText: 'Lihat Selengkapnya',
  },
  {
    title: 'Pelatihan, Pembuatan Portofolio & Magang',
    link: '/pelatihan',
    description: [
      {
        text: 'Kursus bahasa dengan berbagai tingkatan.',
        icon: Card1,
      },
      {
        text: 'Pelatihan budaya asing dan etika kerja.',
        icon: Card2,
      },
      {
        text: 'Pelatihan kompetensi kerja spesifik sesuai industri dan sektor.',
        icon: Card3,
      },
      {
        text: 'Menyediakan tempat magang.',
        icon: Card4,
      },
      {
        text: 'Simulasi dan bimbingan interview kerja.',
        icon: Card5,
      },
      {
        text: 'Mentoring pembuatan CV & tes penerimaan.',
        icon: Card6,
      },
      {
        text: 'Pembuatan portofolio profesional.',
        icon: Card7,
      },
    ],
    buttonText: 'Lihat Selengkapnya',
  },
  {
    title: 'Sertifikasi, Tes & Asesmen Kompetensi',
    link: '/tes-sertifikasi',
    description: [
      {
        text: 'Tes kemampuan bahasa asing (JLPT/NAT/SSW).',
        icon: Card1,
      },
      {
        text: 'Tes dan sertifikasi keterampilan kerja yang diakui perusahaan di negara tujuan.',
        icon: Card2,
      },
    ],
    buttonText: 'Lihat Selengkapnya',
  },
  {
    title: 'Layanan Permit, Visa & Asuransi',
    link: '/visa-izin-tinggal',
    description: [
      {
        text: 'Pengurusan visa kerja dan izin tinggal.',
        icon: Card1,
      },
      {
        text: 'Pengaturan perjalanan ke negara tujuan.',
        icon: Card2,
      },
      {
        text: 'Asuransi kesehatan dan kerja selama masa kerja.',
        icon: Card3,
      },
    ],
    buttonText: 'Lihat Selengkapnya',
  },
  {
    title: 'Pembiayaan',
    link: '/solusi-lengkap',
    description: [
      {
        text: 'Fasilitas pembiayaan untuk transportasi pesawat, biaya hidup di negara asing, pembiayaan visa & permit.',
        icon: Card1,
      },
      {
        text: 'Tersedia beragam pilihan penyedia pembiayaan (Bank & Fintech), dengan tenor angsuran yang beragam.',
        icon: Card2,
      },
    ],
    buttonText: 'Lihat Selengkapnya',
  },
  {
    title: 'Layanan Kedatangan & Pusat Bantuan',
    link: '/solusi-lengkap',
    description: [
      {
        text: 'Bantuan saat tiba di negara tujuan.',
        icon: Card1,
      },
      {
        text: 'Komunitas pekerja Indonesia di negara tujuan.',
        icon: Card2,
      },
      {
        text: 'Hotline 24 jam untuk kondisi darurat.',
        icon: Card3,
      },
      {
        text: 'Layanan hukum lintas negara untuk menangani masalah kerja.',
        icon: Card4,
      },
    ],
    buttonText: 'Lihat Selengkapnya',
  },
];

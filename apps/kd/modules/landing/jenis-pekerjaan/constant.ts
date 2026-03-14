import { TChoicePekerjaanCardProps } from '@kampus-gratis/apps/kd/components/landing-page/card-pekerjaan/types';
import Card1 from './assets/program-card-1.png';
import Card2 from './assets/program-card-2.png';
import Card3 from './assets/program-card-3.png';

export const ContentCardPekerjaan: Array<TChoicePekerjaanCardProps> = [
  {
    title: 'Pekerjaan Rumah Tangga',

    src: Card1,
    link: '/pekerjaan-rumah-tangga',
    description: [
      'Negara: Hong Kong, Singapura, Taiwan',
      'Tugas: Membersihkan rumah, memasak, merawat anak',
      'Gaji: Rp12-18 juta/bulan',
      'Benefit: Akomodasi & makan ditanggung',
    ],
    buttonText: 'Pelajari Selengkapnya',
  },
  {
    title: 'Perawatan Lansia',

    src: Card2,
    link: '/pekerjaan-rumah-tangga',
    description: [
      'Negara: Jepang, Jerman, Kanada',
      'Tugas: Membersihkan rumah, memasak, merawat anak',
      'Gaji: Rp25-35 juta/bulan',
      'Benefit: Asuransi kesehatan & bonus tahunan',
    ],
    buttonText: 'Pelajari Selengkapnya',
  },
  {
    title: 'Industri Lainnya',

    src: Card3,
    link: '/pekerjaan-rumah-tangga',
    description: [
      'Pabrik Makanan (Korea Selatan)',
      'Perhotelan (Timur Tengah)',
      'Konstruksi (Malaysia)',
    ],
    buttonText: 'Cek Semua Lowongan',
  },

  //   {
  //     title: 'Pekerjaan Rumah Tangga',
  //     countries: ['Hong Kong', 'Singapura', 'Taiwan'],
  //     duties: 'Membersihkan rumah, memasak, merawat anak',
  //     salary: 'Rp12-18 juta/bulan',
  //     benefits: 'Akomodasi & makan ditanggung',
  //     buttonText: 'Lihat Syarat',
  //     src: Card1,
  //     link: '/pekerjaan-rumah-tangga',
  //   },
  //   {
  //     title: 'Perawatan Lansia',
  //     countries: ['Jepang', 'Jerman', 'Kanada'],
  //     duties: 'Merawat lansia, bantu aktivitas sehari-hari',
  //     salary: 'Rp25-35 juta/bulan',
  //     benefits: 'Asuransi kesehatan & bonus tahunan',
  //     buttonText: 'Pelajari Selengkapnya',
  //     src: Card2,
  //     link: '/perawatan-lansia',
  //   },
  //   {
  //     title: 'Industri Lainnya',
  //     countries: [
  //       'Pabrik Makanan (Korea Selatan)',
  //       'Perhotelan (Timur Tengah)',
  //       'Konstruksi (Malaysia)',
  //     ],
  //     duties: '-',
  //     salary: '-',
  //     benefits: '-',
  //     buttonText: 'Cek Semua Lowongan',
  //     src: Card3,
  //     link: '/industri-lainnya',
  //   },
];

// KG
// export const ContentCardPekerjaan: Array<TChoicePekerjaanCardProps> = [
//   {
//     title: 'Paket C (Setara SMA)',
//     tag: '6 Program Studi',
//     src: Card1,
//     link: '/administrasi',
//   },
//   {
//     title: 'Tes Minat & Bakat',
//     tag: 'Sertifikasi Bootcamp',
//     src: Card2,
//     link: '/tes-minat-bakat',
//   },
//   {
//     title: 'Tes Kepemimpinan',
//     tag: 'Sertifikasi Bootcamp',
//     src: Card3,
//     link: '/tes-minat-bakat',
//   },
// ];

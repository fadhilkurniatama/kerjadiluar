import { TChoiceDukunganCardProps } from '@kampus-gratis/apps/kg/components/landing-page/card-dukungan/types';
import Card1 from './assets/program-card-1.jpg';
import Card2 from './assets/program-card-2.png';
import Card3 from './assets/program-card-3.png';

export const ContentCardDukungan: Array<TChoiceDukunganCardProps> = [
  {
    title: 'Pembuatan CV Profesional',
    src: Card1,
    link: '/pekerjaan-rumah-tangga',
    description: [
      'Format standar internasional',
      'Disesuaikan dengan jenis pekerjaan',
      'Highlight keahlian dan pengalaman relevan',
    ],
    quote: 'CV adalah tiket pertama Anda, kami buatkan yang terbaik',
    buttonText: 'Cek Semua Lowongan',
  },
  {
    title: 'Bimbingan Wawancara',

    src: Card2,
    link: '/pekerjaan-rumah-tangga',
    description: [
      'Simulasi interview dalam bahasa target',
      'Tips menjawab pertanyaan sulit',
      'Pelatihan bahasa & komunikasi',
    ],
    quote: 'Lebih percaya diri dalan menghadapi interview asing',
    buttonText: 'Cek Semua Lowongan',
  },
  {
    title: 'Pengurus Dokumen 10% Legal',

    src: Card3,
    link: '/pekerjaan-rumah-tangga',
    description: [
      'Bantuan dari awal sampai Visa keluar',
      'Konsultasi dokumen gratis',
      'Proses cepat & Transparan',
    ],
    quote: 'Tak perlu pusing ngurus dokumen, kami yang handle!',
    buttonText: 'Cek Semua Lowongan',
  },
  {
    title: 'Paket Lengkap Hanya RP 1,5 Juta',

    src: Card1,
    link: '/pekerjaan-rumah-tangga',
    description: ['CV Profesional', '3x sesi wawancara', 'Pendamping dokumen'],
    quote: '(Harga Normal RP 2,5 Juta)',
    buttonText: 'Cek Semua Lowongan',
  },
];

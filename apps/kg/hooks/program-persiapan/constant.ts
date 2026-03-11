export interface ProgramPersiapan {
  id: string;
  name: string;
  description: string;
  duration: string;
  category: 'bahasa' | 'teknis' | 'softskill';
  level: string;
  moduleCount: number;
  isFree: boolean;
  thumbnail?: string;
}

export const DUMMY_PROGRAM_PERSIAPAN: ProgramPersiapan[] = [
  {
    id: '1',
    name: 'Persiapan Bahasa Jepang Level N4',
    description: 'Pelajari bahasa Jepang tingkat lanjut untuk persiapan kerja di berbagai sektor industri di Jepang.',
    duration: '3 Bulan',
    category: 'bahasa',
    level: 'Menengah',
    moduleCount: 12,
    isFree: false,
    thumbnail: '/images/kerjadiluar/landingPage/HeroSection/section_gambar1.png',
  },
  {
    id: '2',
    name: 'Percakapan Bahasa Korea Sehari-hari',
    description: 'Kuasai percakapan dasar hingga menengah bahasa Korea untuk bekal kerja di Korea Selatan.',
    duration: '2 Bulan',
    category: 'bahasa',
    level: 'Pemula',
    moduleCount: 8,
    isFree: true,
    thumbnail: '/images/kerjadiluar/landingPage/invitation/poster-1.png',
  },
  {
    id: '3',
    name: 'Teknisi Manufaktur Dasar',
    description: 'Pelatihan skill teknis manufaktur untuk memenuhi standar kerja luar negeri, mulai dari pengoperasian mesin hingga Quality Control.',
    duration: '2 Bulan',
    category: 'teknis',
    level: 'Pemula',
    moduleCount: 8,
    isFree: true,
    thumbnail: '/images/kerjadiluar/landingPage/competency/competency-image-1.png',
  },
  {
    id: '4',
    name: 'Sistem Mekatronika & Otomasi',
    description: 'Pelajari dasar-dasar sistem otomasi industri yang banyak dibutuhkan di pabrik-pabrik Jepang.',
    duration: '3 Bulan',
    category: 'teknis',
    level: 'Menengah',
    moduleCount: 10,
    isFree: false,
    thumbnail: '/images/kerjadiluar/landingPage/competency/competency-image-2.png',
  },
  {
    id: '5',
    name: 'Komunikasi Lintas Budaya',
    description: 'Tingkatkan softskill komunikasi untuk adaptasi di lingkungan kerja global yang dinamis.',
    duration: '1 Bulan',
    category: 'softskill',
    level: 'Menengah',
    moduleCount: 4,
    isFree: true,
    thumbnail: '/images/kerjadiluar/landingPage/invitation/keterampilan-1.png',
  },
  {
    id: '6',
    name: 'Etos Kerja & Adaptasi Budaya',
    description: 'Pahami budaya kerja Jepang dan Korea: disiplin, hierarki, etos kerja, dan cara beradaptasi dengan cepat.',
    duration: '1 Bulan',
    category: 'softskill',
    level: 'Pemula',
    moduleCount: 5,
    isFree: true,
    thumbnail: '/images/kerjadiluar/landingPage/invitation/keterampilan-2.png',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  origin: string;
  destination: string;
  quote: string;
  avatar: string;
  program: string;
}

export const DUMMY_TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Rina Kusuma',
    origin: 'Surabaya, Jawa Timur',
    destination: 'Jepang ­ƒç»­ƒçÁ',
    quote: 'Berkat program bahasa Jepang dan bimbingan dari KerjaDiluar, saya bisa lolos seleksi dan sekarang bekerja di Toyota, Nagoya. Program ini benar-benar mengubah hidup saya!',
    avatar: 'R',
    program: 'Persiapan Bahasa Jepang Level N4',
  },
  {
    id: '2',
    name: 'Dimas Pratama',
    origin: 'Bandung, Jawa Barat',
    destination: 'Korea Selatan ­ƒç░­ƒçÀ',
    quote: 'Modul komunikasi lintas budaya sangat membantu saya adaptasi di korea. dalam 2 bulan saya sudah bisa ngobrol sama rekan kerja dengan lancar!',
    avatar: 'D',
    program: 'Komunikasi Lintas Budaya',
  },
  {
    id: '3',
    name: 'Siti Nuraeni',
    origin: 'Tasikmalaya, Jawa Barat',
    destination: 'Jepang ­ƒç»­ƒçÁ',
    quote: 'Program teknis manufaktur di sini lengkap banget. Saya yang awalnya sama sekali tidak paham mesin, sekarang jadi operator produksi di perusahaan elektronik di Osaka.',
    avatar: 'S',
    program: 'Teknisi Manufaktur Dasar',
  },
];

export const FAQ_DATA = [
  {
    q: 'Berapa lama waktu yang dibutuhkan untuk menyelesaikan satu program?',
    a: 'Durasi bervariasi tergantung program, mulai dari 1 bulan hingga 3 bulan. Anda bisa belajar secara mandiri sesuai jadwal yang fleksibel.',
  },
  {
    q: 'Apakah sertifikat program diakui di luar negeri?',
    a: 'Sertifikat kami diakui oleh mitra perusahaan di Jepang dan Korea yang bekerja sama dengan KerjaDiluar. Kami terus memperluas jaringan mitra kami.',
  },
  {
    q: 'Apakah ada bimbingan penempatan kerja setelah lulus program?',
    a: 'Ya! Alumni program mendapat akses ke layanan penyaluran kerja KerjaDiluar, termasuk job matching dengan perusahaan di Jepang dan Korea.',
  },
  {
    q: 'Apakah program tersedia secara online atau harus hadir tatap muka?',
    a: 'Semua program tersedia secara online 100%, sehingga dapat diakses dari mana saja di seluruh Indonesia.',
  },
  {
    q: 'Berapa biaya yang diperlukan untuk program berbayar?',
    a: 'Harga bervariasi per program. Anda bisa konsultasi langsung dengan tim kami untuk mendapat informasi harga terkini dan opsi cicilan.',
  },
];

export type TFeatureComparison = {
  feature: string;
  gratis: boolean;
  mahasiswa: boolean;
  skilledWorker: boolean;
};

export const FeatureComparisonData: TFeatureComparison[] = [
  {
    feature: 'Pelatihan Bahasa Jepang bersertifikasi JLPT',
    gratis: true,
    mahasiswa: true,
    skilledWorker: true,
  },
  {
    feature: 'Akses materi belajar mandiri',
    gratis: true,
    mahasiswa: true,
    skilledWorker: true,
  },
  {
    feature: 'Mentoring persiapan interview & pembuatan CV',
    gratis: true,
    mahasiswa: true,
    skilledWorker: true,
  },
  {
    feature: 'Kesempatan magang sambil belajar',
    gratis: true,
    mahasiswa: false,
    skilledWorker: false,
  },
  {
    feature: 'Pengembangan CV dan portofolio dari awal',
    gratis: true,
    mahasiswa: false,
    skilledWorker: false,
  },
  {
    feature: 'Pengembangan portofolio profesional',
    gratis: false,
    mahasiswa: true,
    skilledWorker: false,
  },
  {
    feature: 'Program magang sudah disiapkan',
    gratis: false,
    mahasiswa: true,
    skilledWorker: false,
  },
  {
    feature: 'Pelatihan skill sesuai kebutuhan industri',
    gratis: false,
    mahasiswa: true,
    skilledWorker: false,
  },
  {
    feature: 'Pendampingan penuh hingga penempatan kerja',
    gratis: false,
    mahasiswa: true,
    skilledWorker: false,
  },
  {
    feature: 'Tanpa pelatihan umum, langsung kerja',
    gratis: false,
    mahasiswa: false,
    skilledWorker: true,
  },
  {
    feature: 'Pilih lowongan dan gaji impian di Jepang',
    gratis: false,
    mahasiswa: false,
    skilledWorker: true,
  },
  {
    feature: 'Langsung kerja tanpa magang',
    gratis: false,
    mahasiswa: false,
    skilledWorker: true,
  },
  {
    feature: 'Durasi fleksibel',
    gratis: true,
    mahasiswa: false,
    skilledWorker: false,
  },
  {
    feature: 'Durasi terstruktur 6-12 bulan',
    gratis: false,
    mahasiswa: true,
    skilledWorker: false,
  },
  {
    feature: 'Durasi intensif 3-6 bulan',
    gratis: false,
    mahasiswa: false,
    skilledWorker: true,
  },
];

export type TPaketPricingItem = {
  id: number;
  name: string;
  subName: string;
  price: string;
  priceNote: string;
  duration: string;
  isPopular: boolean;
  features: string[];
  buttonText: string;
  buttonHref: string;
  showContactButton?: boolean;
};

export const PaketPricingData: TPaketPricingItem[] = [
  {
    id: 1,
    name: 'Paket Santai & Gratis',
    subName: 'Bagi Yang Mau Kerja di Jepang & Korea',
    price: 'Gratis',
    priceNote: 'Tanpa biaya apapun',
    duration: 'Fleksibel, sesuai kemampuan',
    isPopular: false,
    features: [
      'Pelatihan Bahasa Jepang bersertifikasi JLPT',
      'Kesempatan magang sambil belajar',
      'Pengembangan CV dan portofolio dari awal',
      'Mentoring hingga siap interview kerja',
      'Akses materi belajar mandiri',
    ],
    buttonText: 'Pilih Paket',
    buttonHref: '/cara-daftar',
    showContactButton: false,
  },
  {
    id: 2,
    name: 'Paket Intensif',
    subName: 'Bagi Mahasiswa & Baru Lulus',
    price: 'Hubungi Kami',
    priceNote: 'Konsultasi harga terbaik',
    duration: '6 – 12 bulan terstruktur',
    isPopular: true,
    features: [
      'Pelatihan Bahasa Jepang bersertifikasi JLPT',
      'Pengembangan portofolio profesional',
      'Program magang sudah disiapkan',
      'Pelatihan skill sesuai kebutuhan industri',
      'Mentoring persiapan interview & pembuatan CV',
      'Pendampingan penuh hingga penempatan kerja',
    ],
    buttonText: 'Pilih Paket',
    buttonHref: '/cara-daftar',
    showContactButton: true,
  },
  {
    id: 3,
    name: 'Paket Intensif',
    subName: 'Bagi Skilled Worker (Pekerja Berpengalaman)',
    price: 'Hubungi Kami',
    priceNote: 'Negosiasi paket khusus',
    duration: '3 – 6 bulan intensif',
    isPopular: false,
    features: [
      'Pelatihan Bahasa Jepang bersertifikasi JLPT',
      'Tanpa pelatihan umum, langsung kerja',
      'Mentoring persiapan interview & pembuatan CV',
      'Pilih lowongan dan gaji impian di Jepang & Korea',
      'Langsung kerja tanpa magang',
    ],
    buttonText: 'Pilih Paket',
    buttonHref: '/cara-daftar',
    showContactButton: true,
  },
];

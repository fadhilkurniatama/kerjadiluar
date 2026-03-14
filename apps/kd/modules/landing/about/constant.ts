import { TabContentMap, TabItem } from './landing-about';

export const brand = 'Kerjadiluar.id';

export const AboutTabs: TabItem[] = [
  {
    key: 'tentang',
    title: 'Tentang Kami',
    subtitle: brand,
    icon: '/images/kerjadiluar/landingPage/about/tentang-kami-icon.svg',
  },
  {
    key: 'visi',
    title: 'Visi',
    subtitle: brand,
    icon: '/images/kerjadiluar/landingPage/about/visi-icon.svg',
  },
  {
    key: 'misi',
    title: 'Misi',
    subtitle: brand,
    icon: '/images/kerjadiluar/landingPage/about/misi-icon.svg',
  },
  {
    key: 'tujuan',
    title: 'Tujuan',
    subtitle: brand,
    icon: '/images/kerjadiluar/landingPage/about/tujuan-icon.svg',
  },
];

export const TabContent: TabContentMap = {
  tentang: {
    title: 'Tentang Kami',
    desc: `Di dukung oleh KampusGratis.id, M-Knows.id & Nivandria.id,
kerjadiluar.id mencoba merubah landscape penyaluran tenaga kerja terdidik (skilled workers)
Indonesia ke luar negeri, khususnya Jepang, Korea, Asean, Eropa & Arab. Grup perusahaan
kami telah berdiri dari 20 tahun, karena nya telah teruji.`,
  },
  visi: {
    title: 'Visi',
    desc: `Menjadi platform terpercaya pilihan masyarakat, dalam penyaluran dan pelatihan
tenaga kerja ke luar negeri, dengan layanan yang profesional, amanah, dan berkualitas.`,
  },
  misi: {
    title: 'Misi',
    list: [
      'Memberikan layanan penyaluran kerja yang aman, lengkap, dan nyaman.',
      'Meningkatkan pengetahuan dan kesiapan kerja melalui program pelatihan tepat guna.',
      'Menyediakan pelatihan & sertifikasi sesuai standar internasional dan regulasi pemerintah.',
    ],
  },
  tujuan: {
    title: 'Tujuan',
    list: [
      'Menyediakan layanan penyaluran & pelatihan berkualitas dengan prinsip perlindungan pekerja.',
      'Melayani calon tenaga kerja dengan etika dan profesionalisme.',
      'Meningkatkan kapasitas karyawan internal untuk layanan yang unggul.',
      'Menjadi mitra amanah bagi kampus/lembaga/perusahaan luar negeri.',
    ],
  },
};

import { TCaraDaftarItem } from './type';

export const DUMMY_CARA_DAFTAR_DATA: TCaraDaftarItem[] = [
  {
    id: 1,
    step_number: 1,
    title: 'Buat Akun & Lengkapi Profil',
    description:
      'Daftar akun di platform Kerjadiluar dan lengkapi data diri Anda termasuk KTP, ijazah, dan informasi pribadi lainnya.',
    icon: 'user-plus',
    is_required: true,
  },
  {
    id: 2,
    step_number: 2,
    title: 'Pilih Program & Negara Tujuan',
    description:
      'Pilih program kerja yang sesuai dengan keahlian Anda. Tersedia program untuk Jepang (Tokutei Ginou, Magang) dan Korea Selatan (EPS-TOPIK).',
    icon: 'globe',
    is_required: true,
  },
  {
    id: 3,
    step_number: 3,
    title: 'Ikuti Tes Seleksi Awal',
    description:
      'Lakukan tes kemampuan dasar meliputi tes bahasa, tes kesehatan, dan tes kompetensi sesuai bidang yang dipilih.',
    icon: 'clipboard-check',
    is_required: true,
  },
  {
    id: 4,
    step_number: 4,
    title: 'Ikuti Program Pelatihan',
    description:
      'Setelah lolos seleksi, ikuti pelatihan bahasa dan budaya kerja negara tujuan selama 3-6 bulan.',
    icon: 'book-open',
    is_required: true,
  },
  {
    id: 5,
    step_number: 5,
    title: 'Proses Dokumen & Visa',
    description:
      'Tim kami akan membantu pengurusan dokumen seperti paspor, visa kerja, dan surat-surat pendukung lainnya.',
    icon: 'file-text',
    is_required: true,
  },
  {
    id: 6,
    step_number: 6,
    title: 'Keberangkatan & Penempatan',
    description:
      'Setelah semua dokumen selesai, Anda akan diberangkatkan dan ditempatkan di perusahaan tujuan dengan pendampingan penuh.',
    icon: 'plane',
    is_required: true,
  },
];

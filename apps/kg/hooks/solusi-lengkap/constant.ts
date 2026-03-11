export type TStep = {
  title: string;
  description: string;
};

export type TSolusiLengkap = {
  title: string;
  description: string;
  category: 'dokumen' | 'pelatihan' | 'penempatan';
  steps: TStep[];
};

export const SOLUSI_LENGKAP_DATA: TSolusiLengkap[] = [
  {
    title: 'Pendaftaran & Seleksi Berkas',
    description: 'Tahap awal pendaftaran dan verifikasi dokumen administrasi.',
    category: 'dokumen',
    steps: [
      {
        title: 'Registrasi Akun',
        description: 'Membuat akun di platform Kampus Gratis.',
      },
      {
        title: 'Upload Dokumen',
        description:
          'Mengunggah KTP, Ijazah, CV, dan dokumen pendukung lainnya.',
      },
      {
        title: 'Verifikasi',
        description:
          'Tim ahli kami melakukan pengecekan dan validasi keaslian dokumen.',
      },
    ],
  },
  {
    title: 'Pelatihan Kompetensi',
    description:
      'Program pelatihan intensif untuk meningkatkan skill teknis dan non-teknis.',
    category: 'pelatihan',
    steps: [
      {
        title: 'Pre-Test',
        description:
          'Mengukur kemampuan awal peserta untuk penyesuaian materi.',
      },
      {
        title: 'Pelatihan Intensif',
        description:
          'Mengikuti materi pembelajaran, roleplay, dan bimbingan mentor.',
      },
      {
        title: 'Post-Test & Sertifikasi',
        description:
          'Ujian akhir kompetensi untuk mendapatkan sertifikat resmi.',
      },
    ],
  },
  {
    title: 'Penempatan & Keberangkatan',
    description:
      'Proses penyaluran kerja ke mitra perusahaan luar negeri hingga keberangkatan.',
    category: 'penempatan',
    steps: [
      {
        title: 'Matching Perusahaan',
        description:
          'Mencocokkan profil kandidat dengan kebutuhan spesifik mitra perusahaan.',
      },
      {
        title: 'Interview Mitra',
        description:
          'Sesi wawancara langsung dengan pihak perusahaan penyerap tenaga kerja.',
      },
      {
        title: 'Penandatanganan Kontrak',
        description:
          'Kesepakatan tawaran kerja (Offering) dan penandatanganan kontrak kerja.',
      },
      {
        title: 'Medical Check-up',
        description:
          'Pemeriksaan kesehatan akhir untuk memastikan kesiapan fisik.',
      },
      {
        title: 'Keberangkatan',
        description:
          'Pengurusan Visa, tiket, dan proses pemberangkatan menuju negara tujuan.',
      },
    ],
  },
];

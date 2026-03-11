import { TSolusiLengkapItem } from './type';

export const DUMMY_SOLUSI_LENGKAP_DATA: TSolusiLengkapItem[] = [
  {
    id: '1',
    title: 'Pengurusan Dokumen & Visa',
    description:
      'Layanan pengurusan dokumen lengkap mulai dari paspor, visa kerja, hingga dokumen pendukung lainnya yang diperlukan untuk bekerja di Jepang dan Korea.',
    icon: 'DocumentTextIcon',
    category: 'dokumen',
    steps: [
      'Konsultasi awal dan pengecekan kelengkapan dokumen',
      'Pengumpulan dan verifikasi dokumen persyaratan',
      'Pengajuan visa kerja ke kedutaan besar',
      'Monitoring status pengajuan visa',
      'Penerimaan visa dan persiapan keberangkatan',
    ],
  },
  {
    id: '2',
    title: 'Pelatihan Bahasa & Budaya',
    description:
      'Program pelatihan bahasa Jepang atau Korea intensif disertai pemahaman budaya kerja dan kehidupan sehari-hari di negara tujuan.',
    icon: 'AcademicCapIcon',
    category: 'pelatihan',
    steps: [
      'Tes penempatan level bahasa awal',
      'Mengikuti kelas bahasa intensif sesuai level',
      'Pelatihan budaya dan etika kerja negara tujuan',
      'Simulasi percakapan dan situasi kerja nyata',
      'Ujian sertifikasi bahasa (JLPT/TOPIK)',
    ],
  },
  {
    id: '3',
    title: 'Penempatan & Pendampingan Kerja',
    description:
      'Layanan penempatan kerja di perusahaan mitra di Jepang dan Korea dengan pendampingan selama masa awal bekerja hingga adaptasi selesai.',
    icon: 'BriefcaseIcon',
    category: 'penempatan',
    steps: [
      'Matching profil kandidat dengan lowongan tersedia',
      'Wawancara dan seleksi oleh perusahaan mitra',
      'Penandatanganan kontrak kerja',
      'Persiapan keberangkatan dan orientasi',
      'Pendampingan selama 3 bulan pertama di tempat kerja',
    ],
  },
  {
    id: '4',
    title: 'Pelatihan Keterampilan Teknis',
    description:
      'Program pelatihan keterampilan teknis sesuai bidang pekerjaan yang dituju, mengikuti standar industri Jepang dan Korea.',
    icon: 'WrenchScrewdriverIcon',
    category: 'pelatihan',
    steps: [
      'Asesmen keterampilan awal kandidat',
      'Penyusunan program pelatihan sesuai kebutuhan',
      'Pelaksanaan pelatihan teknis di workshop',
      'Praktik kerja dan simulasi lingkungan kerja nyata',
      'Ujian kompetensi dan penerbitan sertifikat',
    ],
  },
];

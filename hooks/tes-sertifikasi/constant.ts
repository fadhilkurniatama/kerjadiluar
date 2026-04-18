import { TTesSertifikasiItem, TTesHasil, TSertifikatTes } from './type.d';

export const MOCK_TES_HASIL: TTesHasil[] = [
  { id: 'hasil-1', tesId: 1, tesName: 'JLPT N3', skor: 95, passing_score: 90, status: 'lulus', tanggal: '2026-02-10', sertifikatUrl: '/sertifikat/jlpt-n3.pdf' },
  { id: 'hasil-2', tesId: 3, tesName: 'Sertifikasi Tokutei Ginou', skor: 58, passing_score: 65, status: 'tidak_lulus', tanggal: '2026-03-05' },
];

export const MOCK_SERTIFIKAT_TES: TSertifikatTes[] = [
  { id: 'sert-1', tesName: 'JLPT N3', issuer: 'Japan Foundation', tanggal: '2026-02-10', downloadUrl: '/sertifikat/jlpt-n3.pdf' },
];

export const DUMMY_TES_SERTIFIKASI_DATA: TTesSertifikasiItem[] = [
  {
    id: 1,
    name: 'JLPT (Japanese Language Proficiency Test)',
    description:
      'Tes kemampuan bahasa Jepang yang diakui secara internasional. Diperlukan minimal level N4 untuk program kerja di Jepang.',
    type: 'bahasa',
    level: 'N5 - N1',
    duration: '105 - 170 menit',
    passing_score: 90,
    fee: 'Rp 350.000',
    next_schedule: '2026-07-06',
    is_required: true,
  },
  {
    id: 2,
    name: 'EPS-TOPIK (Employment Permit System - Test of Proficiency in Korean)',
    description:
      'Tes bahasa Korea yang wajib untuk program EPS (sistem izin kerja) di Korea Selatan. Diselenggarakan oleh HRD Korea.',
    type: 'bahasa',
    level: 'Standar EPS',
    duration: '70 menit',
    passing_score: 80,
    fee: 'Rp 500.000',
    next_schedule: '2026-05-15',
    is_required: true,
  },
  {
    id: 3,
    name: 'Sertifikasi Tokutei Ginou (Specified Skilled Worker)',
    description:
      'Tes kompetensi teknis untuk program pekerja terampil spesifik di Jepang. Mencakup 14 sektor industri.',
    type: 'teknis',
    level: 'Tokutei Ginou 1 & 2',
    duration: '60 - 120 menit',
    passing_score: 65,
    fee: 'Rp 750.000',
    next_schedule: '2026-04-20',
    is_required: true,
  },
  {
    id: 4,
    name: 'Tes Keterampilan Pengelasan (Welding Skill Test)',
    description:
      'Sertifikasi kemampuan pengelasan yang diakui oleh perusahaan manufaktur di Jepang dan Korea Selatan.',
    type: 'keahlian',
    level: 'Basic - Advanced',
    duration: '180 menit (teori + praktik)',
    passing_score: 70,
    fee: 'Rp 1.200.000',
    next_schedule: '2026-03-25',
    is_required: false,
  },
];

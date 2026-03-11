import { TVisaIzinTinggalItem } from './type';

export const DUMMY_VISA_IZIN_TINGGAL_DATA: TVisaIzinTinggalItem[] = [
  {
    id: 1,
    visa_type: 'Visa Kerja (Technical Intern Training)',
    country: 'Jepang',
    description:
      'Visa untuk program pelatihan teknis di Jepang. Berlaku untuk pekerja yang mengikuti program magang teknis resmi melalui JITCO atau organisasi pengirim yang terdaftar.',
    processing_time: '2-3 bulan',
    documents_required: [
      'Paspor dengan masa berlaku minimal 2 tahun',
      'Formulir aplikasi visa (telah diisi lengkap)',
      'Foto paspor 4x3 cm (2 lembar)',
      'Surat penerimaan dari perusahaan Jepang',
      'Certificate of Eligibility (CoE)',
      'Ijazah dan transkrip nilai terakhir',
      'Surat keterangan sehat dari rumah sakit',
      'Sertifikat kemampuan bahasa Jepang (JLPT)',
    ],
    fee: 'Rp 500.000 - Rp 1.000.000',
    status: 'available',
  },
  {
    id: 2,
    visa_type: 'Visa Kerja E-9 (Non-Professional Employment)',
    country: 'Korea Selatan',
    description:
      'Visa kerja untuk tenaga kerja asing non-profesional di Korea Selatan melalui program Employment Permit System (EPS). Wajib lulus tes EPS-TOPIK.',
    processing_time: '1-2 bulan',
    documents_required: [
      'Paspor dengan masa berlaku minimal 1.5 tahun',
      'Formulir aplikasi visa Korea',
      'Foto paspor 3.5x4.5 cm (2 lembar)',
      'Kontrak kerja dari perusahaan Korea',
      'Sertifikat lulus EPS-TOPIK',
      'Surat keterangan catatan kepolisian (SKCK)',
      'Hasil medical check-up',
      'Bukti pelatihan pra-keberangkatan',
    ],
    fee: 'Rp 600.000 - Rp 1.200.000',
    status: 'available',
  },
  {
    id: 3,
    visa_type: 'Specified Skilled Worker (SSW) Visa',
    country: 'Jepang',
    description:
      'Visa untuk pekerja terampil di 14 sektor industri Jepang. Memerlukan kelulusan ujian keterampilan dan bahasa Jepang yang ditentukan pemerintah Jepang.',
    processing_time: '3-4 bulan',
    documents_required: [
      'Paspor dengan masa berlaku minimal 2 tahun',
      'Certificate of Eligibility (CoE)',
      'Sertifikat lulus ujian keterampilan sektor terkait',
      'Sertifikat JLPT N4 atau JFT-Basic A2',
      'Kontrak kerja dari perusahaan Jepang',
      'Riwayat hidup (CV) dalam bahasa Jepang',
      'Surat keterangan pengalaman kerja',
      'Hasil pemeriksaan kesehatan',
    ],
    fee: 'Rp 500.000 - Rp 1.500.000',
    status: 'available',
  },
  {
    id: 4,
    visa_type: 'Visa Kerja E-7 (Special Occupation)',
    country: 'Korea Selatan',
    description:
      'Visa untuk tenaga profesional dengan keahlian khusus di Korea Selatan. Ditujukan bagi pekerja dengan kualifikasi tinggi di bidang IT, teknik, dan profesi khusus lainnya.',
    processing_time: '2-3 bulan',
    documents_required: [
      'Paspor dengan masa berlaku minimal 1.5 tahun',
      'Ijazah S1 atau sertifikat keahlian terkait',
      'Surat rekomendasi dari perusahaan Korea',
      'Kontrak kerja resmi',
      'Portofolio atau bukti pengalaman kerja',
      'Sertifikat TOPIK Level 4 atau lebih',
      'Surat keterangan catatan kepolisian (SKCK)',
      'Foto paspor 3.5x4.5 cm (2 lembar)',
    ],
    fee: 'Rp 800.000 - Rp 1.500.000',
    status: 'unavailable',
  },
];

export type TVisaItem = {
  id: number;
  type: string;
  country: 'Jepang' | 'Korea Selatan';
  countryFlag: string;
  description: string;
  processingTime: string;
  cost: string;
  status: 'available' | 'unavailable';
  documents_required: string[];
  detailedDescription: string;
};

export const VisaData: TVisaItem[] = [
  {
    id: 1,
    type: 'Working Visa',
    country: 'Jepang',
    countryFlag: '🇯🇵',
    description:
      'Visa kerja untuk profesional yang ingin bekerja di Jepang. Cocok untuk lulusan universitas dengan skill khusus dan pengalaman kerja.',
    processingTime: '2-3 bulan',
    cost: 'Rp 5.000.000',
    status: 'available',
    documents_required: [
      'Paspor (minimal 6 bulan)',
      'Foto 4x6 (2 lembar)',
      'Ijazah terakhir',
      'Transkrip nilai',
      'CV lengkap',
      'Surat sponsor dari perusahaan Jepang',
      'Certificate of Eligibility (COE)',
      'Surat keterangan sehat',
    ],
    detailedDescription:
      'Working Visa Jepang adalah visa yang diperuntukkan bagi profesional yang telah mendapatkan tawaran kerja dari perusahaan di Jepang. Visa ini memungkinkan Anda untuk tinggal dan bekerja secara legal di Jepang dengan durasi yang bervariasi tergantung kontrak kerja.',
  },
  {
    id: 2,
    type: 'Student Visa',
    country: 'Jepang',
    countryFlag: '🇯🇵',
    description:
      'Visa pelajar untuk yang ingin melanjutkan studi di Jepang. Tersedia untuk program bahasa, diploma, sarjana, hingga pascasarjana.',
    processingTime: '1-2 bulan',
    cost: 'Rp 3.500.000',
    status: 'available',
    documents_required: [
      'Paspor (minimal 6 bulan)',
      'Foto 4x6 (2 lembar)',
      'Ijazah terakhir',
      'Transkrip nilai',
      'Letter of Acceptance dari universitas',
      'Certificate of Eligibility (COE)',
      'Bukti kemampuan finansial',
      'Surat keterangan sehat',
      'Sertifikat bahasa Jepang (jika ada)',
    ],
    detailedDescription:
      'Student Visa memungkinkan Anda untuk belajar di institusi pendidikan yang diakui di Jepang. Visa ini juga memberikan izin kerja paruh waktu hingga 28 jam per minggu selama masa studi.',
  },
  {
    id: 3,
    type: 'Technical Intern Training Visa',
    country: 'Jepang',
    countryFlag: '🇯🇵',
    description:
      'Program magang teknis untuk pekerja yang ingin mendapatkan pelatihan dan pengalaman kerja di Jepang dalam bidang manufaktur, konstruksi, dan lainnya.',
    processingTime: '3-4 bulan',
    cost: 'Rp 4.000.000',
    status: 'available',
    documents_required: [
      'Paspor (minimal 6 bulan)',
      'Foto 4x6 (2 lembar)',
      'Ijazah SMA/SMK',
      'Sertifikat pelatihan teknis',
      'Surat sponsor dari perusahaan',
      'Certificate of Eligibility (COE)',
      'Surat keterangan sehat',
      'Hasil medical check-up',
    ],
    detailedDescription:
      'Technical Intern Training Program adalah program yang dirancang untuk memberikan pelatihan teknis kepada pekerja asing. Program ini berlangsung 3-5 tahun dengan sistem bertahap.',
  },
  {
    id: 4,
    type: 'Specified Skilled Worker Visa',
    country: 'Jepang',
    countryFlag: '🇯🇵',
    description:
      'Visa untuk pekerja terampil di 14 sektor industri yang mengalami kekurangan tenaga kerja. Tidak memerlukan pendidikan tinggi.',
    processingTime: '2-3 bulan',
    cost: 'Rp 4.500.000',
    status: 'available',
    documents_required: [
      'Paspor (minimal 6 bulan)',
      'Foto 4x6 (2 lembar)',
      'Sertifikat keahlian',
      'Hasil tes kemampuan bahasa Jepang',
      'Hasil tes skill khusus',
      'Surat sponsor dari perusahaan',
      'Certificate of Eligibility (COE)',
    ],
    detailedDescription:
      'Specified Skilled Worker Visa dibuat untuk mengisi kekurangan tenaga kerja di sektor-sektor tertentu seperti perawatan lansia, konstruksi, pertanian, dan hospitality.',
  },
  {
    id: 5,
    type: 'E-7 Visa (Skilled Worker)',
    country: 'Korea Selatan',
    countryFlag: '🇰🇷',
    description:
      'Visa untuk pekerja profesional dengan keahlian khusus di Korea Selatan. Cocok untuk IT, engineering, dan bidang profesional lainnya.',
    processingTime: '1-2 bulan',
    cost: 'Rp 4.000.000',
    status: 'available',
    documents_required: [
      'Paspor (minimal 6 bulan)',
      'Foto 3x4 (2 lembar)',
      'Ijazah terakhir',
      'Transkrip nilai',
      'CV lengkap',
      'Surat kontrak kerja',
      'Surat sponsor dari perusahaan Korea',
      'Sertifikat keahlian',
    ],
    detailedDescription:
      'E-7 Visa adalah visa kerja untuk profesional dengan keahlian khusus yang dibutuhkan di Korea Selatan. Visa ini memungkinkan Anda bekerja di perusahaan Korea dengan durasi 1-3 tahun dan dapat diperpanjang.',
  },
  {
    id: 6,
    type: 'D-2 Visa (Student)',
    country: 'Korea Selatan',
    countryFlag: '🇰🇷',
    description:
      'Visa pelajar untuk program sarjana, magister, atau doktoral di universitas Korea Selatan. Termasuk program pertukaran pelajar.',
    processingTime: '1-2 bulan',
    cost: 'Rp 3.000.000',
    status: 'available',
    documents_required: [
      'Paspor (minimal 6 bulan)',
      'Foto 3x4 (2 lembar)',
      'Ijazah terakhir',
      'Transkrip nilai',
      'Letter of Admission',
      'Bukti kemampuan finansial',
      'Surat keterangan sehat',
      'Sertifikat TOPIK (jika ada)',
    ],
    detailedDescription:
      'D-2 Visa memungkinkan Anda untuk belajar di universitas Korea Selatan. Visa ini juga memberikan izin kerja paruh waktu dengan batasan jam tertentu.',
  },
  {
    id: 7,
    type: 'H-2 Visa (Working Visit)',
    country: 'Korea Selatan',
    countryFlag: '🇰🇷',
    description:
      'Visa kunjungan kerja untuk warga negara tertentu yang ingin bekerja di Korea Selatan dalam jangka waktu terbatas.',
    processingTime: '2-3 bulan',
    cost: 'Rp 3.500.000',
    status: 'unavailable',
    documents_required: [
      'Paspor (minimal 6 bulan)',
      'Foto 3x4 (2 lembar)',
      'Surat undangan kerja',
      'Bukti kemampuan bahasa Korea',
      'Surat keterangan sehat',
      'Hasil medical check-up',
    ],
    detailedDescription:
      'H-2 Visa adalah visa kunjungan kerja yang memungkinkan Anda bekerja di berbagai sektor di Korea Selatan. Saat ini visa ini sedang tidak tersedia untuk pendaftar baru.',
  },
  {
    id: 8,
    type: 'D-4 Visa (Language Training)',
    country: 'Korea Selatan',
    countryFlag: '🇰🇷',
    description:
      'Visa untuk program pelatihan bahasa Korea di language center atau universitas. Cocok untuk yang ingin belajar bahasa Korea intensif.',
    processingTime: '3-4 minggu',
    cost: 'Rp 2.500.000',
    status: 'available',
    documents_required: [
      'Paspor (minimal 6 bulan)',
      'Foto 3x4 (2 lembar)',
      'Ijazah terakhir',
      'Letter of Admission dari language center',
      'Bukti pembayaran kursus',
      'Bukti kemampuan finansial',
      'Surat keterangan sehat',
    ],
    detailedDescription:
      'D-4 Visa dirancang untuk mereka yang ingin belajar bahasa Korea secara intensif. Program ini biasanya berlangsung 3-12 bulan dan dapat diperpanjang.',
  },
];

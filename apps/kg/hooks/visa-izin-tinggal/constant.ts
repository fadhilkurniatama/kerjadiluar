export type TVisaDocument = {
  name: string;
  required: boolean;
};

export type TVisa = {
  id: number;
  tipeVisa: string;
  negara: string;
  flag: string;
  deskripsi: string;
  waktuProses: string;
  dokumen: TVisaDocument[];
  biaya: string;
  status: 'available' | 'unavailable';
};

export const VISA_DATA: TVisa[] = [
  {
    id: 1,
    tipeVisa: 'Working Holiday Visa',
    negara: 'Jepang',
    flag: '🇯🇵',
    deskripsi:
      'Visa untuk bekerja sambil berlibur di Jepang hingga 1 tahun. Cocok untuk usia 18-30 tahun.',
    waktuProses: '4-6 minggu',
    dokumen: [
      { name: 'Paspor (minimal 6 bulan)', required: true },
      { name: 'Foto 4x6 (2 lembar)', required: true },
      { name: 'Surat sponsor dari perusahaan', required: true },
      { name: 'Rekening koran 3 bulan terakhir', required: true },
      { name: 'Sertifikat bahasa Jepang', required: false },
      { name: 'Asuransi perjalanan', required: true },
    ],
    biaya: 'Rp 3.500.000',
    status: 'available',
  },
  {
    id: 2,
    tipeVisa: 'Work Permit Visa',
    negara: 'Korea Selatan',
    flag: '🇰🇷',
    deskripsi:
      'Visa kerja untuk bekerja di Korea Selatan dengan kontrak minimal 1 tahun.',
    waktuProses: '6-8 minggu',
    dokumen: [
      { name: 'Paspor (minimal 6 bulan)', required: true },
      { name: 'Foto 3x4 (4 lembar)', required: true },
      { name: 'Kontrak kerja dari perusahaan Korea', required: true },
      { name: 'Ijazah terakhir (legalisir)', required: true },
      { name: 'SKCK', required: true },
      { name: 'Sertifikat TOPIK', required: false },
    ],
    biaya: 'Rp 4.200.000',
    status: 'available',
  },
  {
    id: 3,
    tipeVisa: 'Skilled Worker Visa',
    negara: 'Jerman',
    flag: '🇩🇪',
    deskripsi:
      'Visa untuk pekerja terampil dengan kualifikasi khusus di bidang IT, engineering, atau kesehatan.',
    waktuProses: '8-12 minggu',
    dokumen: [
      { name: 'Paspor (minimal 6 bulan)', required: true },
      { name: 'Foto biometrik', required: true },
      { name: 'Kontrak kerja', required: true },
      { name: 'Ijazah dan transkrip (terjemahan tersumpah)', required: true },
      { name: 'CV lengkap', required: true },
      { name: 'Sertifikat bahasa Jerman (B1)', required: false },
    ],
    biaya: 'Rp 5.800.000',
    status: 'unavailable',
  },
  {
    id: 4,
    tipeVisa: 'Temporary Work Visa',
    negara: 'Australia',
    flag: '🇦🇺',
    deskripsi:
      'Visa kerja sementara untuk bekerja di Australia hingga 4 tahun dengan sponsor perusahaan.',
    waktuProses: '3-5 bulan',
    dokumen: [
      { name: 'Paspor (minimal 6 bulan)', required: true },
      { name: 'Foto paspor', required: true },
      { name: 'Nomination dari sponsor', required: true },
      { name: 'Skill assessment', required: true },
      { name: 'Tes kesehatan', required: true },
      { name: 'IELTS/TOEFL', required: true },
    ],
    biaya: 'Rp 8.500.000',
    status: 'available',
  },
  {
    id: 5,
    tipeVisa: 'Tier 2 Work Visa',
    negara: 'Inggris',
    flag: '🇬🇧',
    deskripsi:
      'Visa kerja untuk profesional dengan sponsor dari perusahaan UK yang terdaftar.',
    waktuProses: '3-4 bulan',
    dokumen: [
      { name: 'Paspor (minimal 6 bulan)', required: true },
      { name: 'Certificate of Sponsorship', required: true },
      { name: 'Bukti kemampuan bahasa Inggris', required: true },
      { name: 'Bukti keuangan', required: true },
      { name: 'TB test certificate', required: true },
      { name: 'Criminal record certificate', required: false },
    ],
    biaya: 'Rp 12.000.000',
    status: 'unavailable',
  },
  {
    id: 6,
    tipeVisa: 'Employment Pass',
    negara: 'Singapura',
    flag: '🇸🇬',
    deskripsi:
      'Visa kerja untuk profesional, manajer, dan eksekutif dengan gaji minimum SGD 5,000.',
    waktuProses: '2-4 minggu',
    dokumen: [
      { name: 'Paspor (minimal 6 bulan)', required: true },
      { name: 'Foto paspor', required: true },
      { name: 'Ijazah terakhir', required: true },
      { name: 'Transkrip nilai', required: true },
      { name: 'Surat penawaran kerja', required: true },
      { name: 'CV lengkap', required: true },
    ],
    biaya: 'Rp 2.800.000',
    status: 'available',
  },
];

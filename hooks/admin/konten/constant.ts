import { TCaraKerjaStep, TSolusiItem, TFaq } from './type.d';

export const SOLUSI_CATEGORY_LABELS: Record<TSolusiItem['category'], string> = {
  persiapan: 'Persiapan',
  penempatan: 'Penempatan',
  pendampingan: 'Pendampingan',
};

export const MOCK_CARA_KERJA: TCaraKerjaStep[] = [
  { id: 'ck-1', order: 1, title: 'Daftar & Isi Profil', description: 'Buat akun dan lengkapi profil serta dokumen pendukung kamu.', icon: 'UserPlus', isActive: true },
  { id: 'ck-2', order: 2, title: 'Pilih Program', description: 'Pilih paket layanan yang sesuai dengan tujuan negara dan karir kamu.', icon: 'ListChecks', isActive: true },
  { id: 'ck-3', order: 3, title: 'Persiapan & Pelatihan', description: 'Ikuti program pelatihan bahasa, budaya, dan keterampilan kerja.', icon: 'GraduationCap', isActive: true },
  { id: 'ck-4', order: 4, title: 'Proses Penempatan', description: 'Tim kami menghubungkan kamu dengan perusahaan tujuan dan mengurus dokumen.', icon: 'Building2', isActive: true },
  { id: 'ck-5', order: 5, title: 'Berangkat & Bekerja', description: 'Keberangkatan resmi dengan pendampingan penuh dari tim Kerjadiluar.', icon: 'Plane', isActive: true },
];

export const MOCK_SOLUSI: TSolusiItem[] = [
  { id: 'sol-1', title: 'Konsultasi Karir Gratis', description: 'Sesi konsultasi dengan konselor berpengalaman untuk menentukan jalur terbaik.', category: 'persiapan', isActive: true },
  { id: 'sol-2', title: 'Pelatihan Bahasa Intensif', description: 'Kursus bahasa Jepang dan Korea dari nol hingga siap kerja.', category: 'persiapan', isActive: true },
  { id: 'sol-3', title: 'Matching Lowongan Otomatis', description: 'Sistem AI kami mencocokkan profil kamu dengan lowongan yang tersedia.', category: 'penempatan', isActive: true },
  { id: 'sol-4', title: 'Pengurusan Visa & Dokumen', description: 'Tim legal kami mengurus semua proses visa dan dokumen keberangkatan.', category: 'penempatan', isActive: true },
  { id: 'sol-5', title: 'Pendampingan 24/7', description: 'Customer care siap membantu selama kamu bekerja di luar negeri.', category: 'pendampingan', isActive: true },
  { id: 'sol-6', title: 'Program Repatriasi', description: 'Dukungan kepulangan dan re-integrasi setelah masa kontrak selesai.', category: 'pendampingan', isActive: false },
];

export const MOCK_FAQS: TFaq[] = [
  { id: 'faq-1', order: 1, question: 'Berapa biaya program Kerjadiluar?', answer: 'Biaya bervariasi tergantung paket yang dipilih. Tersedia paket Starter, Basic, dan Premium.', isActive: true },
  { id: 'faq-2', order: 2, question: 'Apakah saya perlu sudah bisa bahasa Jepang/Korea?', answer: 'Tidak perlu. Kami menyediakan program pelatihan bahasa dari nol.', isActive: true },
  { id: 'faq-3', order: 3, question: 'Berapa lama proses dari daftar hingga berangkat?', answer: 'Rata-rata 6-12 bulan tergantung program dan kesiapan peserta.', isActive: true },
  { id: 'faq-4', order: 4, question: 'Apakah ada garansi penempatan kerja?', answer: 'Kami tidak menjamin penempatan, namun tingkat keberhasilan kami di atas 85%.', isActive: false },
];

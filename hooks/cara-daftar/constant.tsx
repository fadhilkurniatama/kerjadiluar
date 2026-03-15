import {
  UserCircle,
  Package,
  FileText,
  Upload,
  PenTool,
  MessageCircle,
  GraduationCap,
  Plane,
} from 'lucide-react';

export type TStepItem = {
  id: number;
  stepNumber: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  isRequired: boolean;
  details?: string[];
};

export const CaraDaftarSteps: TStepItem[] = [
  {
    id: 1,
    stepNumber: '01',
    title: 'Buat Akun',
    description:
      'Daftar dan buat akun di platform Kerjadiluar.id dengan mengisi data diri lengkap.',
    icon: <UserCircle className="w-7 h-7" />,
    isRequired: true,
    details: [
      'Isi nama lengkap sesuai KTP',
      'Gunakan email aktif',
      'Buat password yang kuat',
      'Verifikasi email Anda',
    ],
  },
  {
    id: 2,
    stepNumber: '02',
    title: 'Pilih Paket',
    description:
      'Pilih paket yang sesuai dengan kebutuhan dan pengalaman Anda.',
    icon: <Package className="w-7 h-7" />,
    isRequired: true,
    details: [
      'Paket Gratis untuk pemula',
      'Paket Mahasiswa untuk fresh graduate',
      'Paket Skilled Worker untuk profesional',
    ],
  },
  {
    id: 3,
    stepNumber: '03',
    title: 'Lengkapi Profil',
    description:
      'Isi data profil lengkap termasuk pendidikan, pengalaman kerja, dan skill.',
    icon: <FileText className="w-7 h-7" />,
    isRequired: true,
    details: [
      'Upload foto profil',
      'Isi riwayat pendidikan',
      'Tambahkan pengalaman kerja',
      'Cantumkan skill dan sertifikat',
    ],
  },
  {
    id: 4,
    stepNumber: '04',
    title: 'Upload Dokumen',
    description: 'Upload dokumen pendukung seperti CV, ijazah, dan sertifikat.',
    icon: <Upload className="w-7 h-7" />,
    isRequired: true,
    details: [
      'CV dalam format PDF',
      'Scan ijazah terakhir',
      'Sertifikat pendukung (jika ada)',
      'Foto KTP',
    ],
  },
  {
    id: 5,
    stepNumber: '05',
    title: 'Tes Kemampuan',
    description: 'Ikuti tes kemampuan bahasa Jepang dan tes minat bakat.',
    icon: <PenTool className="w-7 h-7" />,
    isRequired: true,
    details: [
      'Tes Bahasa Jepang dasar',
      'Tes minat dan bakat',
      'Tes kepribadian',
      'Durasi sekitar 60 menit',
    ],
  },
  {
    id: 6,
    stepNumber: '06',
    title: 'Konsultasi',
    description:
      'Jadwalkan sesi konsultasi dengan mentor untuk membahas rencana karir Anda.',
    icon: <MessageCircle className="w-7 h-7" />,
    isRequired: false,
    details: [
      'Pilih jadwal konsultasi',
      'Diskusi rencana karir',
      'Tanya jawab dengan mentor',
      'Gratis untuk semua paket',
    ],
  },
  {
    id: 7,
    stepNumber: '07',
    title: 'Mulai Belajar',
    description:
      'Akses materi pembelajaran dan mulai perjalanan Anda menuju karir di Jepang.',
    icon: <GraduationCap className="w-7 h-7" />,
    isRequired: true,
    details: [
      'Akses materi Bahasa Jepang',
      'Video tutorial',
      'Live class dengan mentor',
      'Tugas dan latihan',
    ],
  },
  {
    id: 8,
    stepNumber: '08',
    title: 'Penempatan Kerja',
    description:
      'Setelah lulus pelatihan, kami bantu proses penempatan kerja di Jepang.',
    icon: <Plane className="w-7 h-7" />,
    isRequired: true,
    details: [
      'Matching dengan perusahaan',
      'Persiapan interview',
      'Pengurusan visa',
      'Pendampingan hingga berangkat',
    ],
  },
];

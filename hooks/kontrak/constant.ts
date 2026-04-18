import { TKontrakProgram } from './type.d';

export const MOCK_KONTRAK_PROGRAM: TKontrakProgram = {
  id: 'kp-001',
  status: 'pending-signature',
  durasi: '6 bulan',
  tanggalMulai: '2026-05-01',
  tanggalSelesai: '2026-11-01',
  terms: [
    'Peserta wajib mengikuti seluruh program pelatihan yang ditetapkan.',
    'Peserta bersedia ditempatkan di negara tujuan sesuai program yang dipilih.',
    'Peserta tidak diperbolehkan membatalkan program setelah penandatanganan tanpa alasan yang sah.',
    'Kerjadiluar berhak membatalkan kontrak jika peserta melanggar ketentuan.',
  ],
  benefits: [
    'Akses penuh ke semua modul pelatihan bahasa dan budaya',
    'Pendampingan pengurusan visa dan dokumen keberangkatan',
    'Customer care 24/7 selama masa program',
    'Asuransi perjalanan dan kesehatan dasar',
    'Akses komunitas peserta Kerjadiluar',
  ],
  documentUrl: '/dokumen/kontrak-program-kp-001.pdf',
};

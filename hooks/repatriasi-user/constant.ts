import { TChecklistKepulangan, TExitInterviewQuestion, TKontrakInfo } from './type.d';

export const MOCK_KONTRAK_INFO: TKontrakInfo = {
  perusahaan: 'Fujitsu Manufacturing Japan',
  endDate: '2026-05-18',
  daysLeft: 30,
};

export const MOCK_CHECKLIST_KEPULANGAN: TChecklistKepulangan[] = [
  { id: 'ck-1', label: 'Tiket pulang sudah dipesan', done: true },
  { id: 'ck-2', label: 'Clearance dari HRD perusahaan', done: false },
  { id: 'ck-3', label: 'Pengembalian peralatan kerja', done: false },
  { id: 'ck-4', label: 'Penutupan rekening bank lokal', done: false },
  { id: 'ck-5', label: 'Unsubscribe kontrak sewa apartemen', done: false },
  { id: 'ck-6', label: 'Pengurusan dokumen BPJS & asuransi', done: false },
  { id: 'ck-7', label: 'Exit interview Kerjadiluar selesai', done: false },
  { id: 'ck-8', label: 'Bergabung komunitas alumni', done: false },
];

export const EXIT_INTERVIEW_QUESTIONS: TExitInterviewQuestion[] = [
  { id: 'q1', question: 'Bagaimana pengalaman kerja Anda secara keseluruhan?' },
  { id: 'q2', question: 'Apa tantangan terbesar yang Anda hadapi selama di luar negeri?' },
  { id: 'q3', question: 'Apakah program Kerjadiluar mempersiapkan Anda dengan baik?' },
  { id: 'q4', question: 'Apa yang bisa kami tingkatkan dari layanan Kerjadiluar?' },
  { id: 'q5', question: 'Apakah Anda akan merekomendasikan Kerjadiluar kepada orang lain?' },
];

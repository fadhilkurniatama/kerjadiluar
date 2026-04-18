import { TRepatriasi, TExitInterview, TAlumni } from './type.d';

export const MOCK_REPATRIASI: TRepatriasi[] = [
  { id: 'r-001', participantId: 'p-001', participantName: 'Ahmad Rizki Pratama', participantEmail: 'ahmad.rizki@email.com', country: 'jp', company: 'Fujitsu Ltd', contractEndDate: '2026-05-15', status: 'kontrak-habis' },
  { id: 'r-002', participantId: 'p-006', participantName: 'Fatimah Zahra', participantEmail: 'fatimah.zahra@email.com', country: 'jp', company: 'Tokyo Medical Center', contractEndDate: '2026-05-30', status: 'tiket-diproses', ticketInfo: 'GA-890 Jakarta 31 Mei 2026' },
  { id: 'r-003', participantId: 'p-009', participantName: 'Ivan Setiawan', participantEmail: 'ivan.setiawan@email.com', country: 'kr', company: 'Hyundai Heavy Industries', contractEndDate: '2026-04-30', status: 'dalam-perjalanan', ticketInfo: 'KE-629 Jakarta 2 Mei 2026' },
  { id: 'r-004', participantId: 'p-002', participantName: 'Siti Nurhaliza', participantEmail: 'siti.nur@email.com', country: 'kr', company: 'Samsung Electronics', contractEndDate: '2026-06-15', status: 'kontrak-habis' },
  { id: 'r-005', participantId: 'p-007', participantName: 'Gunawan Wijaya', participantEmail: 'gunawan.w@email.com', country: 'kr', company: 'LG Electronics', contractEndDate: '2026-04-20', status: 'sudah-tiba', notes: 'Tiba 22 April 2026' },
];

export const MOCK_EXIT_INTERVIEWS: TExitInterview[] = [
  { id: 'ei-001', participantId: 'p-009', participantName: 'Ivan Setiawan', country: 'kr', company: 'Hyundai Heavy Industries', rating: 5, pengalaman: 'Pengalaman luar biasa. Banyak belajar skill teknis dan budaya kerja Korea yang disiplin.', saran: 'Perlu persiapan bahasa Korea yang lebih intensif sebelum berangkat.', rencanaPulang: 'Buka bengkel las sendiri di kampung halaman.', submittedAt: '2026-04-28T10:00:00Z' },
  { id: 'ei-002', participantId: 'p-007', participantName: 'Gunawan Wijaya', country: 'kr', company: 'LG Electronics', rating: 4, pengalaman: 'Cukup baik secara keseluruhan. Ada beberapa miskomunikasi dengan atasan di awal tapi akhirnya bisa diatasi.', saran: 'Tolong ada pendampingan lebih di 3 bulan pertama, masa adaptasi paling berat.', rencanaPulang: 'Melamar kerja di perusahaan elektronik dalam negeri.', submittedAt: '2026-04-22T14:00:00Z' },
];

export const MOCK_ALUMNI: TAlumni[] = [
  { id: 'a-001', participantId: 'p-007', participantName: 'Gunawan Wijaya', country: 'kr', company: 'LG Electronics', returnDate: '2026-04-22', status: 'tiba' },
  { id: 'a-002', participantId: 'p-009', participantName: 'Ivan Setiawan', country: 'kr', company: 'Hyundai Heavy Industries', returnDate: '2026-05-02', status: 'dalam-perjalanan' },
];

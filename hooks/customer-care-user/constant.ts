import { TTiketUser, TFaqItem } from './type.d';

export const MOCK_TIKETS: TTiketUser[] = [
  { id: 't-1', subjek: 'Pertanyaan soal perpanjangan visa', kategori: 'visa', pesan: 'Apakah bisa perpanjang visa SSW secara mandiri?', status: 'resolved', createdAt: '2026-03-10', resolvedAt: '2026-03-12' },
  { id: 't-2', subjek: 'Gaji belum masuk bulan ini', kategori: 'kontrak', pesan: 'Sudah tanggal 5 tapi gaji belum masuk ke rekening.', status: 'in-progress', createdAt: '2026-04-05' },
  { id: 't-3', subjek: 'Masalah AC di asrama', kategori: 'akomodasi', pesan: 'AC di kamar sudah tidak berfungsi sejak 3 hari lalu.', status: 'open', createdAt: '2026-04-15' },
];

export const MOCK_FAQS: TFaqItem[] = [
  { id: 'f-1', question: 'Bagaimana cara perpanjang visa?', answer: 'Hubungi admin Kerjadiluar minimal 3 bulan sebelum visa berakhir.' },
  { id: 'f-2', question: 'Apa yang harus dilakukan jika sakit?', answer: 'Hubungi nomor darurat dan minta bantuan tim pendamping di negara tujuan.' },
  { id: 'f-3', question: 'Bagaimana cara klaim asuransi?', answer: 'Kumpulkan dokumen klaim dan hubungi tim customer care dengan melampirkan bukti.' },
  { id: 'f-4', question: 'Bisakah saya pulang sebelum kontrak selesai?', answer: 'Kepulangan sebelum kontrak memerlukan persetujuan dan mungkin dikenakan penalti sesuai kontrak.' },
  { id: 'f-5', question: 'Bagaimana cara kirim uang ke keluarga?', answer: 'Anda bisa menggunakan layanan remitansi seperti Wise, Remitly, atau bank lokal.' },
];

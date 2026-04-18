import { TKontrakKerja } from './type.d';

export const MOCK_KONTRAK_KERJA: TKontrakKerja = {
  id: 'kk-001',
  perusahaan: 'Fujitsu Manufacturing Japan',
  negara: 'Jepang',
  industri: 'Manufaktur Elektronik',
  posisi: 'Assembly Technician',
  gaji: '¥280,000/bulan',
  benefits: ['Akomodasi disediakan', 'Makan siang ditanggung', 'Transportasi antar-jemput', 'Asuransi kesehatan', 'Bonus tahunan'],
  durasi: '3 tahun',
  startDate: '2026-06-01',
  endDate: '2029-05-31',
  status: 'active',
  documentUrl: '/dokumen/kontrak-kerja-kk-001.pdf',
};

export type TBadgeType = 'Termasuk Paket' | 'Biaya Tambahan';
export type TBadgeAsuransi = 'Wajib' | 'Opsional';

export interface IPerjalananAsuransi {
  id: string;
  rute: {
    dari: string;
    ke: string;
  };
  maskapai: string;
  estimasiBiaya: {
    min: number;
    max: number;
  };
  badgeType: TBadgeType;
  tanggalKeberangkatan: string;
  durasiPenerbangan: string;
  kelas: string;
}

export interface IPaketAsuransi {
  id: string;
  namaPaket: string;
  provider: string;
  coverage: string[];
  premiBulanan: number;
  masaBerlaku: string;
  checklist: string[];
  badge: TBadgeAsuransi;
}

export const DUMMY_PERJALANAN_ASURANSI: IPerjalananAsuransi[] = [
  {
    id: '1',
    rute: {
      dari: 'Jakarta',
      ke: 'Nagoya',
    },
    maskapai: 'Garuda Indonesia',
    estimasiBiaya: {
      min: 8500000,
      max: 12000000,
    },
    badgeType: 'Termasuk Paket',
    tanggalKeberangkatan: '2026-04-15',
    durasiPenerbangan: '7j 30m',
    kelas: 'Ekonomi',
  },
  {
    id: '2',
    rute: {
      dari: 'Jakarta',
      ke: 'Tokyo',
    },
    maskapai: 'ANA',
    estimasiBiaya: {
      min: 9000000,
      max: 13500000,
    },
    badgeType: 'Termasuk Paket',
    tanggalKeberangkatan: '2026-04-20',
    durasiPenerbangan: '7j 15m',
    kelas: 'Ekonomi',
  },
  {
    id: '3',
    rute: {
      dari: 'Jakarta',
      ke: 'Osaka',
    },
    maskapai: 'Japan Airlines',
    estimasiBiaya: {
      min: 8800000,
      max: 12500000,
    },
    badgeType: 'Biaya Tambahan',
    tanggalKeberangkatan: '2026-04-25',
    durasiPenerbangan: '7j 45m',
    kelas: 'Ekonomi',
  },
  {
    id: '4',
    rute: {
      dari: 'Surabaya',
      ke: 'Tokyo',
    },
    maskapai: 'Garuda Indonesia',
    estimasiBiaya: {
      min: 9500000,
      max: 14000000,
    },
    badgeType: 'Termasuk Paket',
    tanggalKeberangkatan: '2026-05-01',
    durasiPenerbangan: '8j 10m',
    kelas: 'Ekonomi',
  },
  {
    id: '5',
    rute: {
      dari: 'Jakarta',
      ke: 'Seoul',
    },
    maskapai: 'Korean Air',
    estimasiBiaya: {
      min: 7500000,
      max: 11000000,
    },
    badgeType: 'Termasuk Paket',
    tanggalKeberangkatan: '2026-05-05',
    durasiPenerbangan: '6j 45m',
    kelas: 'Ekonomi',
  },
  {
    id: '6',
    rute: {
      dari: 'Bali',
      ke: 'Tokyo',
    },
    maskapai: 'ANA',
    estimasiBiaya: {
      min: 10000000,
      max: 15000000,
    },
    badgeType: 'Biaya Tambahan',
    tanggalKeberangkatan: '2026-05-10',
    durasiPenerbangan: '8j 30m',
    kelas: 'Ekonomi',
  },
];

export const DUMMY_PAKET_ASURANSI: IPaketAsuransi[] = [
  {
    id: '1',
    namaPaket: 'Asuransi Perjalanan Dasar',
    provider: 'Allianz Indonesia',
    coverage: ['Kesehatan', 'Kecelakaan'],
    premiBulanan: 250000,
    masaBerlaku: '12 Bulan',
    checklist: [
      'Biaya pengobatan hingga Rp 500 juta',
      'Evakuasi medis darurat',
      'Santunan kecelakaan Rp 200 juta',
      'Kehilangan bagasi hingga Rp 10 juta',
    ],
    badge: 'Wajib',
  },
  {
    id: '2',
    namaPaket: 'Asuransi Perjalanan Premium',
    provider: 'AXA Mandiri',
    coverage: ['Kesehatan', 'Kecelakaan', 'Jiwa'],
    premiBulanan: 450000,
    masaBerlaku: '12 Bulan',
    checklist: [
      'Biaya pengobatan hingga Rp 1 miliar',
      'Evakuasi medis darurat',
      'Santunan kecelakaan Rp 500 juta',
      'Santunan meninggal dunia Rp 300 juta',
      'Kehilangan bagasi hingga Rp 20 juta',
      'Pembatalan perjalanan',
    ],
    badge: 'Opsional',
  },
  {
    id: '3',
    namaPaket: 'Asuransi Kesehatan Internasional',
    provider: 'Prudential',
    coverage: ['Kesehatan'],
    premiBulanan: 350000,
    masaBerlaku: '12 Bulan',
    checklist: [
      'Biaya pengobatan hingga Rp 750 juta',
      'Rawat inap di luar negeri',
      'Konsultasi dokter spesialis',
      'Obat-obatan resep',
    ],
    badge: 'Wajib',
  },
  {
    id: '4',
    namaPaket: 'Asuransi Kecelakaan Kerja',
    provider: 'Manulife Indonesia',
    coverage: ['Kecelakaan', 'Jiwa'],
    premiBulanan: 300000,
    masaBerlaku: '12 Bulan',
    checklist: [
      'Santunan kecelakaan kerja Rp 400 juta',
      'Cacat tetap total Rp 300 juta',
      'Santunan meninggal dunia Rp 250 juta',
      'Biaya pemulihan fisik',
    ],
    badge: 'Opsional',
  },
  {
    id: '5',
    namaPaket: 'Asuransi Komprehensif',
    provider: 'Sinarmas MSIG Life',
    coverage: ['Kesehatan', 'Kecelakaan', 'Jiwa'],
    premiBulanan: 600000,
    masaBerlaku: '24 Bulan',
    checklist: [
      'Biaya pengobatan hingga Rp 1.5 miliar',
      'Evakuasi medis darurat',
      'Santunan kecelakaan Rp 750 juta',
      'Santunan meninggal dunia Rp 500 juta',
      'Kehilangan bagasi hingga Rp 30 juta',
      'Pembatalan perjalanan',
      'Tanggung jawab hukum pihak ketiga',
    ],
    badge: 'Opsional',
  },
  {
    id: '6',
    namaPaket: 'Asuransi Perjalanan Ekonomis',
    provider: 'BRI Life',
    coverage: ['Kesehatan', 'Kecelakaan'],
    premiBulanan: 180000,
    masaBerlaku: '6 Bulan',
    checklist: [
      'Biaya pengobatan hingga Rp 300 juta',
      'Santunan kecelakaan Rp 150 juta',
      'Kehilangan bagasi hingga Rp 5 juta',
    ],
    badge: 'Wajib',
  },
];

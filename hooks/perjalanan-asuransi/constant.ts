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

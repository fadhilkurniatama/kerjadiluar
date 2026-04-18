export type TLaporanType = 'peserta' | 'lowongan' | 'visa' | 'kontrak' | 'keuangan';

export type TLaporanFilter = {
  type: TLaporanType;
  dateFrom: string;
  dateTo: string;
  format: 'csv' | 'pdf';
};

export type TLaporanRow = Record<string, string | number>;

export type TLaporanResult = {
  type: TLaporanType;
  headers: string[];
  rows: TLaporanRow[];
  generatedAt: string;
};

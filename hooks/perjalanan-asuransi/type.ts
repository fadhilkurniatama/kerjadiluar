export interface PaketAsuransi {
  id: string;
  nama: string;
  provider: string;
  coverage: string[];
  harga: number;
  mata_uang: string;
  durasi_tahun: number;
  created_at: string;
  updated_at: string;
}

export interface TPaketAsuransiResponse {
  code: number;
  status: string;
  data: PaketAsuransi[];
}

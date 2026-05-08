export type TVisaIzinTinggalItem = {
  id: string;
  nama: string;
  negara: string;
  deskripsi: string;
  estimasi_proses: string;
  persyaratan: string[];
  biaya: string;
  status: 'available' | 'unavailable';
  created_at: string;
  updated_at: string;
};

export type TVisaIzinTinggalResponse = {
  code: number;
  status: string;
  message: string;
  data: TVisaIzinTinggalItem[];
};

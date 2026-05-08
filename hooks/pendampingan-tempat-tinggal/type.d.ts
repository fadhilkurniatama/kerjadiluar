export type TPendampinganTempatTinggalItem = {
  id: string;
  nama: string;
  tipe: string;
  negara: string;
  kota: string;
  biaya_per_bulan: number;
  mata_uang: string;
  is_free: boolean;
  fasilitas: string[];
  kapasitas: number;
  unit_tersedia: number;
  thumbnail: string | null;
  deskripsi: string;
  created_at: string;
  updated_at: string;
};

export type TPendampinganTempatTinggalResponse = {
  code: number;
  status: string;
  message: string;
  data: TPendampinganTempatTinggalItem[];
};

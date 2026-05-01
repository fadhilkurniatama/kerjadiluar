export interface PembiayaanScheme {
  id: string;
  nama: string;
  tipe: string;
  deskripsi: string;
  syarat: string[];
  bunga: number;
  tenor_bulan: number;
  max_pinjaman: number;
  status: string;
  created_at: string;
  updated_at: string;
}

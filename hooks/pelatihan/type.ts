export interface Pelatihan {
  id: string;
  judul: string;
  instruktur: string;
  kategori: string;
  negara: string;
  deskripsi: string;
  durasi: string;
  kapasitas: number;
  is_free: boolean;
  harga: number;
  thumbnail?: string;
  status: string;
  jadwal?: string;
  created_at: string;
  updated_at: string;
}

export interface TPelatihanResponse {
  code: number;
  status: string;
  data: Pelatihan[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

export interface TPelatihanDetailResponse {
  code: number;
  status: string;
  data: Pelatihan;
}

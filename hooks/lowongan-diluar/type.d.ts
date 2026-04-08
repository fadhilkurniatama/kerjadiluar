export type TLowonganDiluar = {
  id: string;
  judul: string;
  perusahaan: string;
  negara: string;
  kota: string;
  gajiMin: number;
  gajiMax: number;
  mataUang: string;
  tipeKontrak: string;
  status: string;
  logoPerusahaan: string | null;
  deskripsi: string;
  deskripsiLengkap: string | null;
  tanggungjawab: string[];
  kualifikasi: string[];
  benefit: string[];
  deadline: string;
  kategori: string;
  createdAt: string;
  updatedAt: string;
};

export type TLowonganDiluarResponse = {
  code: number;
  status: string;
  message: string;
  data: TLowonganDiluar[];
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};

export type TLowonganDiluarDetailResponse = {
  code: number;
  status: string;
  message: string;
  data: TLowonganDiluar;
};

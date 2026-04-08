export type TWawancaraPersetujuanItem = {
  id: string;
  lamaranId: string;
  tanggal: string;
  waktu: string;
  linkZoom: string | null;
  statusUser: 'waiting' | 'approved' | 'declined';
  catatanAdmin: string | null;
  createdAt: string;
  updatedAt: string;
  lamaran: {
    id: string;
    namaLengkap: string;
    lowongan: {
      id: string;
      judul: string;
      perusahaan: string;
      negara: string;
      kota: string;
    };
  };
};

export type TWawancaraPersetujuanResponse = {
  code: number;
  status: string;
  message: string;
  data: TWawancaraPersetujuanItem[];
};

export type TWawancaraPersetujuanDetailResponse = {
  code: number;
  status: string;
  message: string;
  data: TWawancaraPersetujuanItem;
};

export type TProgramPersiapanItem = {
  id: string;
  name: string;
  description: string;
  duration: string;
  category: 'bahasa' | 'teknis' | 'softskill';
  level: string;
  thumbnail: string | null;
  moduleCount: number;
  isFree: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TProgramPersiapanResponse = {
  code: number;
  status: string;
  message: string;
  data: TProgramPersiapanItem[];
};

export type TProgramPersiapanDetailResponse = {
  code: number;
  status: string;
  message: string;
  data: TProgramPersiapanItem;
};

export type TDaftarProgramPayload = {
  programId: string;
  namaLengkap: string;
  email: string;
  nomorTelepon: string;
  pendidikanTerakhir: string;
  pengalamanKerja: string;
  motivasi: string;
  jadwalPreferensi: string;
};

export type TPendaftaranProgramItem = {
  id: string;
  userId: string;
  programId: string;
  namaLengkap: string;
  email: string;
  nomorTelepon: string;
  pendidikanTerakhir: string;
  pengalamanKerja: string;
  motivasi: string;
  jadwalPreferensi: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  program: TProgramPersiapanItem;
};

export type TPendaftaranProgramResponse = {
  code: number;
  status: string;
  message: string;
  data: TPendaftaranProgramItem[];
};

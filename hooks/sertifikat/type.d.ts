export type TSertifikatTipe = 'pelatihan' | 'tes' | 'pembekalan' | 'pengalaman-kerja';

export type TSertifikat = {
  id: string;
  nama: string;
  tipe: TSertifikatTipe;
  issuer: string;
  tanggal: string;
  downloadUrl: string;
};

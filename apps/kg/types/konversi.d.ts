export type perguruanAsalType = {
  id?: string;
  title?: string;
};

export type prodiAsalType = {
  id?: string;
  title?: string;
};

export type jurusanAsalType = {
  id?: string;
  title?: string;
};

export type TSyaratKonversi = {
  isOpen: boolean;
  handleClose: () => void;
};

export interface TTableEvaluasi {
  id: number;
  kode: string;
  nama_matkul: string;
  sks: number;
  nama_matkul_asal: string;
  sks_asal: number;
  nilai_akhir: string;
  form_evaluasi_diri: string;
  status_evaluasi_diri: string;
  action: string;
}

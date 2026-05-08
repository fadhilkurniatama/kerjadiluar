export type TPilihanPaketItem = {
  id: string;
  nama: string;
  harga: number;
  mata_uang: string;
  fitur: string[];
  is_popular: boolean;
  status: string;
  created_at: string;
  updated_at: string;
};

export type TPilihanPaketResponse = {
  code: number;
  status: string;
  message: string;
  data: TPilihanPaketItem[];
};

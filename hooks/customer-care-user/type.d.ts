export type TTiketStatus = 'open' | 'in-progress' | 'resolved';
export type TTiketKategori = 'visa' | 'kontrak' | 'akomodasi' | 'pembayaran' | 'lainnya';

export type TTiketUser = {
  id: string;
  subjek: string;
  kategori: TTiketKategori;
  pesan: string;
  status: TTiketStatus;
  createdAt: string;
  resolvedAt?: string;
};

export type TTiketForm = Pick<TTiketUser, 'subjek' | 'kategori' | 'pesan'>;

export type TFaqItem = {
  id: string;
  question: string;
  answer: string;
};

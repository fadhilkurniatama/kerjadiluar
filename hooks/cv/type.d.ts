export type TCvFile = {
  filename: string;
  uploadedAt: string;
  sizeKb: number;
};

export type TPortofolio = {
  id: string;
  judul: string;
  deskripsi: string;
  link?: string;
};

export type TPortofolioForm = Omit<TPortofolio, 'id'>;

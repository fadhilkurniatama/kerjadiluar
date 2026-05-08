export type TGrupKomunitas = {
  id: string;
  nama: string;
  negara: string;
  kota: string;
  deskripsi: string;
  tipe: string;
  jumlah_anggota: number;
  is_private: boolean;
  thumbnail: string | null;
  joined?: boolean;
  created_at: string;
  updated_at: string;
};

export type TPost = {
  id: string;
  grupId: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  likes: number;
  liked: boolean;
  comments: TComment[];
  createdAt: string;
};

export type TComment = {
  id: string;
  authorName: string;
  content: string;
  createdAt: string;
};

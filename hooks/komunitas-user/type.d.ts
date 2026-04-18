export type TGrupKomunitas = {
  id: string;
  nama: string;
  negara: 'jp' | 'kr' | 'all';
  deskripsi: string;
  jumlahAnggota: number;
  joined: boolean;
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

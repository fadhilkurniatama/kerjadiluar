export type TKomunitas = {
  id: string;
  name: string;
  country: 'jp' | 'kr' | 'all';
  description: string;
  memberCount: number;
  postCount: number;
  status: 'active' | 'inactive';
  createdAt: string;
};

export type TPost = {
  id: string;
  komunitasId: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  likesCount: number;
  commentsCount: number;
  status: 'published' | 'hidden' | 'flagged';
  createdAt: string;
};

export type TKomunitasDetail = TKomunitas & {
  posts: TPost[];
};

export type TKomunitasFilters = {
  search?: string;
  status?: 'active' | 'inactive';
  page?: number;
  limit?: number;
};

export type TKomunitasForm = {
  name: string;
  country: 'jp' | 'kr' | 'all';
  description: string;
  status: 'active' | 'inactive';
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

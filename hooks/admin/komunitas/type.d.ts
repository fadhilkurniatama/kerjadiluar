import { Country } from '@/types/common';

export type TKomunitas = {
  id: string;
  name: string;
  country: Country | 'all';
  description: string;
  memberCount: number;
  postCount: number;
  status: 'active' | 'inactive';
  createdAt: string;
};

export type TKomunitasForm = {
  name: string;
  country: Country | 'all';
  description: string;
  status: 'active' | 'inactive';
};

export type TPost = {
  id: string;
  komunitasId: string;
  komunitasName: string;
  authorId: string;
  authorName: string;
  content: string;
  likesCount: number;
  commentsCount: number;
  status: 'published' | 'hidden' | 'flagged';
  createdAt: string;
};

export type TKomunitasFilters = {
  search?: string;
  status?: 'active' | 'inactive';
  page?: number;
  limit?: number;
};

export type TPostFilters = {
  search?: string;
  komunitasId?: string;
  status?: 'published' | 'hidden' | 'flagged';
  page?: number;
  limit?: number;
};

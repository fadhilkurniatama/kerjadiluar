import { api } from 'config/apiConfig';
import { TArticleResponse } from '@/types';

export const articleRequest = async (
  page: string
): Promise<TArticleResponse> => {
  const { data } = await api.get(`/article/filter?page=${page}&limit=5`);

  return data;
};

export const addArticle = async (): Promise<TArticleResponse> => {
  const { data } = await api.post(`/article/create`, {
    id: '',
    title: '',
    content: '',
    thumbnail: '',
    slug: '',
    author_id: '',
    category_id: '',
    updated_at: '',
    created_at: '',
  });
  return data;
};

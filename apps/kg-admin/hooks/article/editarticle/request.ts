import { api } from '../../../config/apiConfig';
import { TArticleResponse } from '../../../types';

export const EditArticleRequest = async (
  id: string | number
): Promise<TArticleResponse> => {
  const { data } = await api.get(`v1/article/update/${id}`);

  return data;
};
export const getArticleBySlug = async (
  slug: string | number
): Promise<TArticleResponse> => {
  const { data } = await api.get(`v1/article/${slug}`);

  return data;
};

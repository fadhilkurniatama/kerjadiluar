import { api } from '../../../config/apiConfig';
import { TArticleResponse, articleSlugResponse } from '../../../types';

export const EditArticleRequest = async (
  id: string | number
): Promise<TArticleResponse> => {
  const { data } = await api.get(`v1/article/update/${id}`);

  return data;
};
export const getArticleBySlug = async (
  slug: string | string[]
): Promise<articleSlugResponse> => {
  const { data } = await api.get(`v1/article/${slug}`);

  return data;
};

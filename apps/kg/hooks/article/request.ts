import {
  ARTICLE,
  ARTICLE_FAVORITE,
  ARTICLE_FILTER,
  ARTICLE_RELATED,
} from '@kampus-gratis/utils';
import { api } from '../../config/api/apiConfig';
import {
  TArticleFavoritePayload,
  TArticleFavoriteResponse,
  TArticleResponse,
} from '../../types/articles';
import { TDetailArticleResponse } from '../../types/articlesDetail';

export const articleGetRequest = async (
  page: number,
  limit: number,
  search: string
): Promise<TArticleResponse> => {
  const { data } = await api.get(
    `${ARTICLE_FILTER}?page=${page}&limit=${limit}&search=${search}&sort_by=TITLE`
  );
  // console.log(page);

  // console.log(data);

  return data;
};

export const articleDetailGetRequest = async (
  slug: string
): Promise<TDetailArticleResponse> => {
  const { data } = await api.get(`${ARTICLE}/${slug}`);

  return data;
};

export const articleRelatedGetRequest = async (
  id: string,
  limit: number
): Promise<TDetailArticleResponse> => {
  const response = await api.get(`${ARTICLE_RELATED}/${id}?limit=${limit}`);
  return response.data; // Mengembalikan data dari respons API
};

// export const articleFavoriteRequest = async (
//     payload: TArticleFavoritePayload
//   ): Promise<TArticleFavoriteResponse> => {
//     const { data } = await api.post(ARTICLE_FAVORITE, payload);
//     console.log(payload);

//     return data;

//   };

export const articleFavoriteRequest = async (
  payload: TArticleFavoritePayload
): Promise<TArticleFavoriteResponse> => {
  const { data } = await api.post(ARTICLE_FAVORITE, payload);
  // console.log(payload);
  return data;
};

export const articleFavoriteDeleteRequest = async (
  id: string
): Promise<TArticleFavoriteResponse> => {
  const response = await api.delete(`${ARTICLE_FAVORITE}/${id}`);
  return response.data; // Mengembalikan data dari respons API
};

// export const articleFavoriteGetRequest = async (): Promise<TArticleResponse> => {
//   try {
//     const { data } = await api.get(`${ARTICLE_FAVORITE}`);
//     console.log(data);
//     return data;
//   } catch (error) {
//     // Handle errors appropriately
//     throw error;
//   }
// }

export const articleFavoriteGetRequest = async (
  page: number,
  limit: number,
  search: string
): Promise<TArticleResponse> => {
  const { data } = await api.get(
    `${ARTICLE_FAVORITE}?page=${page}&limit=${limit}&search=${search}&sort_by=TITLE`
  );
  // console.log(limit);

  // console.log(data);

  return data;
};

import { ARTICLE, ARTICLE_FAVORITE, ARTICLE_FILTER, ARTICLE_RELATED } from '@kampus-gratis/utils';
import { api } from '../../config/api/apiConfig';
<<<<<<< HEAD
import { TArticleFavoritePayload, TArticleFavoriteResponse, TArticleResponse } from '../../types/articles';
import { TDetailArticleResponse } from 'apps/kg/types/articlesDetail';
=======
import { TArticleResponse } from '../../types/articles';
import { TDetailArticleResponse } from '../../types/articlesDetail';
>>>>>>> 5da76f12a3fc90b09c4d1d24b1fad5a93d3f444b

export const articleGetRequest = async (
  page: number,
  limit: number,
  search: string
): Promise<TArticleResponse> => {
  const { data } = await api.get(
    `${ARTICLE_FILTER}?page=${page}&limit=${limit}&search=${search}&sort_by=TITLE`
  );
  //    console.log(data);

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
  const { data } = await api.get(`${ARTICLE_RELATED}/${id}?limit=${limit}`);

<<<<<<< HEAD
}

export const articleFavoriteRequest = async (
    payload: TArticleFavoritePayload
  ): Promise<TArticleFavoriteResponse> => {
    const { data } = await api.post(ARTICLE_FAVORITE, payload);
    console.log(payload);
    
    return data;
  };

  export const articleFavoriteGetRequest = async (): Promise<TArticleResponse> => {
    const { data } = await api.get(`${ARTICLE_FAVORITE}`);
   console.log(data);
   
    
    return data;

}
=======
  return data;
};
>>>>>>> 5da76f12a3fc90b09c4d1d24b1fad5a93d3f444b

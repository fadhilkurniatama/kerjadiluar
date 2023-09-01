import { ARTICLE, ARTICLE_FILTER } from '@kampus-gratis/utils';
import { api } from '../../config/api/apiConfig';
import { TArticleResponse } from '../../types/articles';

export const articleGetRequest = async (page : number, limit: number ): Promise<TArticleResponse> => {

   
    const { data } = await api.get(`${ARTICLE_FILTER}?page=${page}&limit=${limit}&sort_by=TITLE`);
   console.log(data);
   
    
    return data;

}
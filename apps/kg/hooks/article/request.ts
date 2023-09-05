import { ARTICLE, ARTICLE_FILTER, ARTICLE_RELATED } from '@kampus-gratis/utils';
import { api } from '../../config/api/apiConfig';
import { TArticleResponse } from '../../types/articles';
import { TDetailArticleResponse } from 'apps/kg/types/articlesDetail';

export const articleGetRequest = async (page : number, limit: number, search: string ): Promise<TArticleResponse> => {
    const { data } = await api.get(`${ARTICLE_FILTER}?page=${page}&limit=${limit}&search=${search}&sort_by=TITLE`);
   console.log(data);
   
    
    return data;

}

export const articleDetailGetRequest = async (slug : string): Promise<TDetailArticleResponse> => {
    const { data } = await api.get(`${ARTICLE}/${slug}`);
    
    return data;

}

export const articleRelatedGetRequest = async (id : string, limit: number): Promise<TDetailArticleResponse> => {
    const { data } = await api.get(`${ARTICLE_RELATED}/${id}?limit=${limit}`);
    
    return data;

}
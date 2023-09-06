'use client'

import { TMetaErrorResponse } from "@kampus-gratis/utils";
import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { TArticleFavoritePayload, TArticleResponse, TuseArticleData } from "../../types/articles";
import { articleDetailGetRequest, articleFavoriteGetRequest, articleFavoriteRequest, articleGetRequest, articleRelatedGetRequest } from "./request";
import { useRecoilState } from "recoil";
import { articleDataState } from "apps/kg/recoil/atoms/article";
import { TDetailArticleResponse } from "apps/kg/types/articlesDetail";
import { useRouter } from "next/navigation";


export const useGetArticle = (page: number, limit: number, search: string): UseQueryResult<TArticleResponse, TMetaErrorResponse> => useQuery({
    queryKey: ["article-get"],
    queryFn: async () => await articleGetRequest(page, limit, search),
   
})

export const useArticleData = (): TuseArticleData => {
    const [get, set] = useRecoilState(articleDataState)
    return {
        getArticleData: get,
        setArticleData: (val) => set(val),
    }
}

export const useGetArticleDetail = (slug: string) => {
    const router = useRouter();
  
    return useQuery(["article-detail", slug], async () => {
      try {
        const response = await articleDetailGetRequest(slug);
        return response;
      } catch (error) {
        router.push('/sekilas-ilmu');
  
        throw error;
      }
    });
  };
  
export const useGetArticleRelated = (id: string, limit: number): UseQueryResult<TDetailArticleResponse, TMetaErrorResponse> => {
    return useQuery(["article-related", id, limit], async () => {
      const response = await articleRelatedGetRequest(id, limit);
      return response.data;
    });
  };

  export const useFavoriteArticle = (id: string): UseQueryResult<TArticleFavoritePayload, TMetaErrorResponse> => useQuery({
    queryKey: ["article-favorite"],
    queryFn: async () => await articleFavoriteRequest({article_id: id}),
   
})

export const useGetArticleFavorite = (): UseQueryResult<TArticleResponse, TMetaErrorResponse> => useQuery({
  queryKey: ["article-get-favorite"],
  queryFn: async () => await articleFavoriteGetRequest(),
 
})
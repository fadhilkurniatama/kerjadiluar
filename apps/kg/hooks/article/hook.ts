'use client';

import { TMetaErrorResponse } from "@kampus-gratis/utils";
import { useMutation, UseMutationResult, useQuery, UseQueryResult } from "@tanstack/react-query";
import { TArticleFavoritePayload, TArticleResponse, TuseArticleData, TuseArticleFavortieData } from "../../types/articles";
import { articleDetailGetRequest, articleFavoriteDeleteRequest, articleFavoriteGetRequest, articleFavoriteRequest, articleGetRequest, articleRelatedGetRequest } from "./request";
import { useRecoilState } from "recoil";
import { articleDataState, articleFavoriteDataState } from "../../recoil/atoms/article";
import { TDetailArticleResponse } from "../../types/articlesDetail";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";



export const useGetArticle = (
  page: number,
  limit: number,
  search: string
): UseQueryResult<TArticleResponse, TMetaErrorResponse> =>
  useQuery({
    queryKey: ['article-get'],
    queryFn: async () => await articleGetRequest(page, limit, search),
  });

export const useArticleData = (): TuseArticleData => {
  const [get, set] = useRecoilState(articleDataState);
  return {
    getArticleData: get,
    setArticleData: (val) => set(val),
  };
};

export const useGetArticleDetail = (slug: string) => {
    const router = useRouter();
  
    return useQuery(["article-detail", slug], async () => {
      try {
        const response = await articleDetailGetRequest(slug);
        return response;
      } catch (error) {
        router.push('/sekilas-ilmu');
      }
    });
  };
  
export const useGetArticleRelated = (id: string, limit: number): UseQueryResult<TDetailArticleResponse, TMetaErrorResponse> => {
    return useQuery(["article-related", id, limit], async () => {
      const response = await articleRelatedGetRequest(id, limit);
      return response.data;
    });
  };

  // export const useFavoriteArticle = (id: string): UseQueryResult<TArticleFavoritePayload, TMetaErrorResponse> => {
  //   return useQuery(["article-favorite", id], async () => {
  //     if (!id) {
  //       return null;
  //     }
  //     const response = await articleFavoriteRequest({ article_id: id });
  //     articleFavoriteGetRequest()
  //     return response.data; // Sesuaikan dengan struktur respons API Anda
  //   });
  // };

  export const useFavoriteArticle = (): UseMutationResult<
  TArticleResponse,
  TMetaErrorResponse,
  TArticleFavoritePayload
> => {
  return useMutation({
    mutationKey: ['article-favorite-post'],
    mutationFn: async (payload) => await articleFavoriteRequest(payload),
  });
};

export const useFavoriteArticleDelete = (): UseMutationResult<
  TArticleResponse,
  TMetaErrorResponse,
  { article_id: string } // Ubah parameter menjadi objek { article_id: string }
> => {
  return useMutation({
    mutationKey: ['article-favorite-delete'],
    mutationFn: async ({ article_id }) => await articleFavoriteDeleteRequest(String(article_id)),
  });
};

// export const useGetArticleFavorite = (): UseQueryResult<TArticleResponse, TMetaErrorResponse> => {
//   return useQuery(["article-get-favorite"], async () => {
//     try {
//       const data = await articleFavoriteGetRequest();
//       return data;
//     } catch (error) {
//       throw error;
//     }
//   });
// }

export const useGetArticleFavorite = (
  page: number,
  limit: number,
  search: string,
): UseQueryResult<TArticleResponse, TMetaErrorResponse> => {
  const { data: session } = useSession();
  return useQuery({
    enabled: !!session,
    queryKey: ['article-get-favorite'],
    queryFn: async () => {
      try {
        const response = await articleFavoriteGetRequest(page, limit, search);
        return response;
      } catch (error) {
       
      }
    },
  });
};


  export const useArticleFavoriteData = (): TuseArticleFavortieData => {
    const [get, set] = useRecoilState(articleFavoriteDataState);
    return {
      getArticleFavoriteData: get,
      setArticleFavoriteData: (val) => set(val),
    };
  };
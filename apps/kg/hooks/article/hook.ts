'use client';

import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TArticleResponse, TuseArticleData } from '../../types/articles';
import {
  articleDetailGetRequest,
  articleGetRequest,
  articleRelatedGetRequest,
} from './request';
import { useRecoilState } from 'recoil';
import { articleDataState } from '../../recoil/atoms/article';
import { TDetailArticleResponse } from '../../types/articlesDetail';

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

export const useGetArticleDetail = (
  slug: string
): UseQueryResult<TDetailArticleResponse, TMetaErrorResponse> =>
  useQuery({
    queryKey: ['article-detail'],
    queryFn: async () => await articleDetailGetRequest(slug),
  });

export const useGetArticleRelated = (
  id: string,
  limit: number
): UseQueryResult<TDetailArticleResponse, TMetaErrorResponse> => {
  return useQuery(['article-related', id, limit], async () => {
    const response = await articleRelatedGetRequest(id, limit);
    return response.data;
  });
};

import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { articleDataState } from '../../recoil/atoms/article';
import { useRecoilState } from 'recoil';
import { articleRequest } from './request';
import { TArticleResponse } from '../../../kg-admin/types';

export const useArticle = (
  page: number,
  limit: number,
  search: string
): UseQueryResult<TArticleResponse> => {
  return useQuery({
    queryKey: ['get-article', page],
    queryFn: async () => await articleRequest(page, limit, search),
  });
};

export const useArticleData = () => {
  const [get, set] = useRecoilState(articleDataState);

  return {
    getArticleData: get as any,
    setArticleData: (val: any) => set(val),
  };
};

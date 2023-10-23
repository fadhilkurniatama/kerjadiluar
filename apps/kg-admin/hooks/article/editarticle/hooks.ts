import { UseQueryResult, useQuery } from '@tanstack/react-query';
import {
  EditArticleRequest,
  getArticleBySlug,
} from '../../article/editarticle/request';
import {
  TArticleResponse,
  TArticleSlugResponse,
  articleSlugResponse,
} from '../../../../kg-admin/types';
import { useRecoilState } from 'recoil';
import { PopupDeleteEditArticle } from './atom';
import { TEditArticlePayload } from './type';

export const useEditArticle = (
  id: string | string[]
): UseQueryResult<TArticleResponse> => {
  return useQuery({
    queryKey: ['get-article', id],
    queryFn: async () => await EditArticleRequest(id),
  });
};
export const useGetArticleBySlug = (
  slug: string | string[]
): UseQueryResult<articleSlugResponse, TArticleSlugResponse> => {
  return useQuery({
    queryKey: ['get-article', slug],
    queryFn: async () => await getArticleBySlug(slug),
    staleTime: Infinity,
  });
};

type TReturnTypes = {
  setEditStatus: (val: boolean) => void;
  getEditStatus: boolean;
};
export const usePopUpEditArticle = (): TReturnTypes => {
  const [get, set] = useRecoilState(PopupDeleteEditArticle);
  return {
    setEditStatus: (val) => set(val),
    getEditStatus: get,
  };
};

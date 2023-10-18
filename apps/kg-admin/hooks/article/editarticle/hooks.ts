import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { EditArticleRequest } from '../../article/editarticle/request';
import { TArticleResponse } from '../../../../kg-admin/types';
import { useRecoilState } from 'recoil';
import { PopupDeleteEditArticle } from './atom';

export const useArticle = (
  id: string | number
): UseQueryResult<TArticleResponse> => {
  return useQuery({
    queryKey: ['get-article', id],
    queryFn: async () => await EditArticleRequest(id),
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

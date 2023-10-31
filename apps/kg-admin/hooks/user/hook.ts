import { TUserDataResponse } from '../../types';
import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { TMetaErrorResponse } from '../../types/Meta';
import { userRequest } from './request';

export const useUser = (
  page: number,
  limit: number,
  search: string
): UseQueryResult<TUserDataResponse, TMetaErrorResponse> => {
  return useQuery({
    queryKey: ['get-userAdmin', page],
    queryFn: async () => await userRequest(page, limit, search),
    staleTime: Infinity,
  });
};

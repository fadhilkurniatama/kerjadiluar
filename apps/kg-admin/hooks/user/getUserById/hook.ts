import { TUserDataById } from '../../../types';
import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { TMetaErrorResponse } from '../../../types/Meta';
import { userRequestById } from './request';

export const useUserById = (
  id: string | string[]
): UseQueryResult<TUserDataById, TMetaErrorResponse> => {
  return useQuery({
    queryKey: ['get-userAdmin-ById', id],
    queryFn: async () => await userRequestById(id),
    staleTime: Infinity,
  });
};

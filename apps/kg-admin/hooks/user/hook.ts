import { TUserDataResponse } from '../../types';
import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { TMetaErrorResponse } from '../../types/Meta';
import { userRequest } from './request';

export const useUser = (): UseQueryResult<
  TUserDataResponse,
  TMetaErrorResponse
> => {
  return useQuery({
    queryKey: ['get-userAdmin'],
    queryFn: async () => await userRequest(),
    staleTime: Infinity,
  });
};

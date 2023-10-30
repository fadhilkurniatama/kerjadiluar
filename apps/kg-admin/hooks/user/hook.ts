import { TUserDataResponse } from '../../types';
import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { TMetaErrorResponse } from '../../types/Meta';
import { userAllRequest, userRequest } from './request';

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

export const useAllUser = (): UseQueryResult<
  TUserDataResponse,
  TMetaErrorResponse
> => {
  return useQuery({
    queryKey: ['get-user-all'],
    queryFn: async () => await userAllRequest(),
    staleTime: Infinity,
  });
};

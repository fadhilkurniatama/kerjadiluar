import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { TCategoriesResponse } from '../../../types';
import { categoriesRequest } from './request';

export const useCategories = (): UseQueryResult<TCategoriesResponse> => {
  return useQuery({
    queryKey: ['get-categories'],
    queryFn: async () => await categoriesRequest(),
    staleTime: Infinity,
  });
};

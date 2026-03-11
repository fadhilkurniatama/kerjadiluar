import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TSolusiLengkapResponse } from './type';
import { getSolusiLengkapList } from './api';

export const useSolusiLengkapList = (): UseQueryResult<TSolusiLengkapResponse> =>
  useQuery({
    queryKey: ['get-solusi-lengkap'],
    queryFn: async () => await getSolusiLengkapList(),
  });

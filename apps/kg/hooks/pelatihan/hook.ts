import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TPelatihanResponse } from './type';
import { getPelatihanList } from './api';

export const usePelatihanList = (): UseQueryResult<TPelatihanResponse> =>
  useQuery({
    queryKey: ['get-pelatihan'],
    queryFn: async () => await getPelatihanList(),
  });

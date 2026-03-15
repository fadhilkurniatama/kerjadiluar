import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TProgramPersiapanResponse } from './type';
import { getProgramPersiapanList } from './api';

export const useProgramPersiapanList = (): UseQueryResult<TProgramPersiapanResponse> =>
  useQuery({
    queryKey: ['get-program-persiapan'],
    queryFn: async () => await getProgramPersiapanList(),
  });

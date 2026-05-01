import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TPelatihanResponse } from './type';
import { getPelatihanList, getPelatihanDetail } from './api';

export const usePelatihanList = (): UseQueryResult<TPelatihanResponse> =>
  useQuery({
    queryKey: ['get-pelatihan'],
    queryFn: async () => await getPelatihanList(),
  });

export const usePelatihanDetail = (id: string) =>
  useQuery({
    queryKey: ['get-pelatihan', id],
    queryFn: async () => await getPelatihanDetail(id),
    enabled: !!id,
  });

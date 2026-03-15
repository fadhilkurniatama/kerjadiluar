import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TPilihanPaketResponse } from './type';
import { getPilihanPaketList } from './api';

export const usePilihanPaketList = (): UseQueryResult<TPilihanPaketResponse> =>
  useQuery({
    queryKey: ['get-pilihan-paket'],
    queryFn: async () => await getPilihanPaketList(),
  });

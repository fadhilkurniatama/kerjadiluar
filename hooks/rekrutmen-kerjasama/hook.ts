import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TRekrutmenKerjasamaResponse } from './type';
import { getRekrutmenKerjasamaList } from './api';

export const useRekrutmenKerjasamaList = (): UseQueryResult<TRekrutmenKerjasamaResponse> =>
  useQuery({
    queryKey: ['get-rekrutmen-kerjasama'],
    queryFn: async () => await getRekrutmenKerjasamaList(),
  });

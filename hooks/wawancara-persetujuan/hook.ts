import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TWawancaraPersetujuanResponse } from './type';
import { getWawancaraPersetujuanList } from './api';

export const useWawancaraPersetujuanList = (): UseQueryResult<TWawancaraPersetujuanResponse> =>
  useQuery({
    queryKey: ['get-wawancara-persetujuan'],
    queryFn: async () => await getWawancaraPersetujuanList(),
  });

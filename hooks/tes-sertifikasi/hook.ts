import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TTesSertifikasiResponse } from './type';
import { getTesSertifikasiList } from './api';

export const useTesSertifikasiList = (): UseQueryResult<TTesSertifikasiResponse> =>
  useQuery({
    queryKey: ['get-tes-sertifikasi'],
    queryFn: async () => await getTesSertifikasiList(),
  });

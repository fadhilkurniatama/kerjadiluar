import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TTesSertifikasiResponse } from './type';
import { getTesSertifikasiList, getTesHasilList } from './api';

export const useTesSertifikasiList = (): UseQueryResult<TTesSertifikasiResponse> =>
  useQuery({
    queryKey: ['get-tes-sertifikasi'],
    queryFn: async () => await getTesSertifikasiList(),
  });

export const useTesHasilList = (userId: string) =>
  useQuery({
    queryKey: ['get-tes-hasil', userId],
    queryFn: async () => await getTesHasilList(userId),
    enabled: !!userId,
  });

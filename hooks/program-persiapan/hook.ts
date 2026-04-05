import { useQuery, useMutation, useQueryClient, UseQueryResult, UseMutationResult } from '@tanstack/react-query';
import { TProgramPersiapanResponse, TProgramPersiapanDetailResponse, TDaftarProgramPayload, TPendaftaranProgramResponse } from './type';
import { getProgramPersiapanList, getProgramPersiapanDetail, daftarProgram, getStudiKu } from './api';

export const useProgramPersiapanList = (): UseQueryResult<TProgramPersiapanResponse> =>
  useQuery({
    queryKey: ['get-program-persiapan'],
    queryFn: getProgramPersiapanList,
  });

export const useProgramPersiapanDetail = (id: string): UseQueryResult<TProgramPersiapanDetailResponse> =>
  useQuery({
    queryKey: ['get-program-persiapan-detail', id],
    queryFn: () => getProgramPersiapanDetail(id),
    enabled: !!id,
  });

export const useDaftarProgram = (): UseMutationResult<any, Error, TDaftarProgramPayload> => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ['daftar-program'],
    mutationFn: daftarProgram,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['get-program-persiapan'] });
      queryClient.invalidateQueries({ queryKey: ['get-studi-ku'] });
    },
  });
};

export const useStudiKu = (): UseQueryResult<TPendaftaranProgramResponse> =>
  useQuery({
    queryKey: ['get-studi-ku'],
    queryFn: getStudiKu,
  });

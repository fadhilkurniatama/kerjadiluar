import { useQuery, useMutation, UseQueryResult, UseMutationResult } from '@tanstack/react-query';
import { TWawancaraPersetujuanResponse, TWawancaraPersetujuanDetailResponse } from './type';
import { getWawancaraPersetujuanList, getWawancaraPersetujuanDetail, confirmWawancara } from './api';

export const useWawancaraPersetujuanList = (): UseQueryResult<TWawancaraPersetujuanResponse> =>
  useQuery({
    queryKey: ['get-wawancara-persetujuan'],
    queryFn: getWawancaraPersetujuanList,
  });

export const useWawancaraPersetujuanDetail = (id: string): UseQueryResult<TWawancaraPersetujuanDetailResponse> =>
  useQuery({
    queryKey: ['get-wawancara-persetujuan-detail', id],
    queryFn: () => getWawancaraPersetujuanDetail(id),
    enabled: !!id,
  });

export const useConfirmWawancara = (): UseMutationResult<
  TWawancaraPersetujuanDetailResponse,
  Error,
  { id: string; statusUser: 'approved' | 'declined' }
> =>
  useMutation({
    mutationKey: ['confirm-wawancara'],
    mutationFn: ({ id, statusUser }) => confirmWawancara(id, statusUser),
  });

import { UseQueryResult, useMutation, useQuery } from '@tanstack/react-query';
import { accPengjuanAdm, pengajuanAdmGetRequest } from './request';
import { TPengajuanAdmResponse } from '../../../types/pengajuan/administrasi/type';

export const useGetPengjuanAdm = (): UseQueryResult<TPengajuanAdmResponse> =>
  useQuery({
    queryKey: ['get-leaderboard-user'],
    queryFn: async () => await pengajuanAdmGetRequest(),
  });

export const useAccPengajuanAdm = (): any => {
  return useMutation({
    mutationKey: ['acc-pengajuan-adm'],
    mutationFn: async (id: string | number) => await accPengjuanAdm(id),
  });
};

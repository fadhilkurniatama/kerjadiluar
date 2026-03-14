import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TLowonganDiluarResponse } from './type';
import { getLowonganDiluarList } from './api';

export const useLowonganDiluarList = (): UseQueryResult<TLowonganDiluarResponse> =>
  useQuery({
    queryKey: ['get-lowongan-diluar'],
    queryFn: async () => await getLowonganDiluarList(),
  });

import { useQuery, useMutation, UseQueryResult, UseMutationResult } from '@tanstack/react-query';
import { TLowonganDiluarResponse, TLowonganDiluarDetailResponse } from './type';
import {
  getLowonganDiluarList,
  getLowonganDiluarDetail,
  submitLamaran,
  getLamaranList,
  getLamaranDetail,
} from './api';

export const useLowonganDiluarList = (params?: {
  search?: string;
  negara?: string;
  tipe_kontrak?: string;
  status?: string;
  page?: number;
  limit?: number;
}): UseQueryResult<TLowonganDiluarResponse> =>
  useQuery({
    queryKey: ['get-lowongan-diluar', params],
    queryFn: async () => await getLowonganDiluarList(params),
  });

export const useLowonganDiluarDetail = (id: string): UseQueryResult<TLowonganDiluarDetailResponse> =>
  useQuery({
    queryKey: ['get-lowongan-diluar-detail', id],
    queryFn: async () => await getLowonganDiluarDetail(id),
    enabled: !!id,
  });

export const useSubmitLamaran = (): UseMutationResult<any, Error, Parameters<typeof submitLamaran>[0]> =>
  useMutation({
    mutationKey: ['submit-lamaran'],
    mutationFn: submitLamaran,
  });

export const useLamaranList = (): UseQueryResult<any> =>
  useQuery({
    queryKey: ['get-lamaran-list'],
    queryFn: getLamaranList,
  });

export const useLamaranDetail = (id: string): UseQueryResult<any> =>
  useQuery({
    queryKey: ['get-lamaran-detail', id],
    queryFn: () => getLamaranDetail(id),
    enabled: !!id,
  });

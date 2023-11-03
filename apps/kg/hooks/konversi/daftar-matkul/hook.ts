import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { UseQueryResult, useMutation, useQuery } from '@tanstack/react-query';
import { TConversionListMatkul } from '../../../types/konversi';
import {
  conversionListMatkulRequest,
  postMatkulConversionRequest,
} from './request';

export const useGetListMatkulConvercions = (): UseQueryResult<
  TConversionListMatkul,
  TMetaErrorResponse
> =>
  useQuery({
    queryKey: ['list-matkul-conversion'],
    queryFn: async () => await conversionListMatkulRequest(),
  });

export const usePostMatkulConversion = () =>
  useMutation({
    mutationKey: ['post-matkul-conversion'],
    mutationFn: async (payload) => await postMatkulConversionRequest(payload),
  });

import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { TConversionListMatkul } from '../../../types/konversi';
import { listMatkulConversionRequest } from './request';

export const useGetListMatkulConvercions = (): UseQueryResult<
  TConversionListMatkul,
  TMetaErrorResponse
> =>
  useQuery({
    queryKey: ['list-matkul-conversion'],
    queryFn: async () => await listMatkulConversionRequest(),
  });

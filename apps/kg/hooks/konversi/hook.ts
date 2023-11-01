import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { TConversionDetailMatkul } from '../../types/konversi';
import { detailMatkulConversionRequest } from './request';

export const useGetDetailMatkulConversion = (
  id: string
): UseQueryResult<TConversionDetailMatkul, TMetaErrorResponse> =>
  useQuery({
    queryKey: ['detail-matkul-conversion', id],
    queryFn: async () => await detailMatkulConversionRequest(id),
  });

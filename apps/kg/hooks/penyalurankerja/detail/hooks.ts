import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { TPenyaluranKerjaResponse } from '../../../types/penyalurankerja';
import { jobGetByIdRequest } from './api';

export const useGetJobById = (
  id: number | string
): UseQueryResult<TPenyaluranKerjaResponse, TMetaErrorResponse> =>
  useQuery({
    queryKey: ['job-get-by-id', id],
    queryFn: async () => await jobGetByIdRequest(id),
    staleTime: Infinity,
  });

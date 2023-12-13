import { UseQueryResult, useQuery } from '@tanstack/react-query';
import {
  TSubjectDetailsResponse,
  TSubjectSessionsResponse,
} from '../../../types/subjectDetails';
import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { subjectDetailsGetRequest } from './request';

export const useGetSubjectDetailsById = (
  id: string | number
): UseQueryResult<TSubjectSessionsResponse, TMetaErrorResponse> =>
  useQuery({
    queryKey: ['subject-details-get', id],
    queryFn: async () => await subjectDetailsGetRequest(id),
  });

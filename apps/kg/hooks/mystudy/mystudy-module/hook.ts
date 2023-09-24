import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { TMyStudyResponse } from '../../../types/mystudy-module';
import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { mystudyGetRequest } from './request';

export const useGetMyStudy = (): UseQueryResult<
  TMyStudyResponse,
  TMetaErrorResponse
> =>
  useQuery({
    queryKey: ['mystudy-get'],
    queryFn: async () => await mystudyGetRequest(),
  });

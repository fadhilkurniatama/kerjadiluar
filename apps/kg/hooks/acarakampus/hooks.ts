import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { TEventResponse } from '../../types/acarakampus';
import { eventGetRequest } from './api';
import { TMetaErrorResponse } from '@kampus-gratis/utils';

export const useGetEvent = (): UseQueryResult<
  TEventResponse,
  TMetaErrorResponse
> =>
  useQuery({
    queryKey: ['event-get'],
    queryFn: async () => await eventGetRequest(),
  });

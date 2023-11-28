import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { TRencanaStudiResponse } from '../../types/rencana-studi';
import { getSubject } from './request';

export const useGetAllSubject = (): // limit: string,
// order: string,
// title: string,
// page: string,
// session_id?: string
UseQueryResult<TRencanaStudiResponse> =>
  useQuery({
    queryKey: ['get-all-discussion'],
    queryFn: async () => await getSubject(),
  });

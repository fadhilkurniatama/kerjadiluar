import { UseQueryResult, useQuery } from '@tanstack/react-query';
import {
  TRencanaStudiResponse,
  TStudyPlanFilter,
} from '../../types/rencana-studi';
import { getStudyPlanFilter, getSubject } from './request';

export const useGetAllSubject = (): // limit: string,
// order: string,
// title: string,
// page: string,
// session_id?: string
UseQueryResult<TRencanaStudiResponse> =>
  useQuery({
    queryKey: ['get-all-subject'],
    queryFn: async () => await getSubject(),
  });

export const useGetFilter = (): UseQueryResult<TStudyPlanFilter> =>
  useQuery({
    queryKey: ['get-filter'],
    queryFn: async () => await getStudyPlanFilter(),
  });

import { UseQueryResult, useQuery } from '@tanstack/react-query';
import {
  TRencanaStudiResponse,
  TStudyPlanFilter,
} from '../../types/rencana-studi';
import { getStudyPlanFilter, getSubject } from './request';

export const useGetAllSubject = (
  major_id?: string,
  semester?: string,
  credit?: string,
  level?: string,
  search?: string
): UseQueryResult<TRencanaStudiResponse> =>
  useQuery({
    queryKey: ['get-all-subject', major_id, semester, credit, level, search],
    queryFn: async () =>
      await getSubject(major_id, semester, credit, level, search),
  });

export const useGetFilter = (): UseQueryResult<TStudyPlanFilter> =>
  useQuery({
    queryKey: ['get-filter'],
    queryFn: async () => await getStudyPlanFilter(),
  });

import { UseMutationResult, UseQueryResult, useMutation, useQuery } from '@tanstack/react-query';
import {
  TDataTakeStudyPlanResponse,
  TDetailStudyPlanResponse,
  TDetailStudyPlanSessionsResponse,
  TRencanaStudiResponse,
  TSemesterResponse,
  TStudyPlanFilter,
} from '../../types/rencana-studi';
import { detailStudyPlanRequest, getSemester, getStudyPlanFilter, getSubject, sessionsStudyPlanRequest, studentSubjectPlanTake } from './request';
import { TMetaErrorResponse } from '@kampus-gratis/utils';

export const useGetAllSubject = (
  major_id?: string,
  semester?: number | string,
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

  export const useGetSemester = (): UseQueryResult<TSemesterResponse> =>
  useQuery({
    queryKey: ['get-semester'],
    queryFn: async () => await getSemester(),
  });

  export const useGetDetailStudyPlan = (
    id: string
  ): UseQueryResult<TDetailStudyPlanResponse, TMetaErrorResponse> => {
    return useQuery({
      queryKey: ['get-detail-study-plan', id],
      queryFn: async () => await detailStudyPlanRequest(id),
    });
  };
  
  export const useGetSessionsDetailStudyPlan = (
    id: string | number
  ): UseQueryResult<TDetailStudyPlanSessionsResponse, TMetaErrorResponse> => {
    return useQuery({
      queryKey: ['get-detail-study-plan-sessions', id],
      queryFn: async () => await sessionsStudyPlanRequest(id),
    });
  };

  export const useTakeSubjectPlan = (): UseMutationResult<
  TDataTakeStudyPlanResponse,
  TMetaErrorResponse,
  string,
  unknown
> => {
  return useMutation({
    mutationKey: ['post-take-student-subject'],
    mutationFn: async (id) => await studentSubjectPlanTake(id),
  });
};


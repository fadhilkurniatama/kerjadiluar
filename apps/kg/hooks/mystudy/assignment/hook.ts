import {
  UseMutationResult,
  UseQueryResult,
  useMutation,
  useQuery,
} from '@tanstack/react-query';
import { mystudyAssignmentState } from '../../../recoil/atoms/mystudy-assignment';
import {
  TMyStudyAssignmentResponse,
  TMyStudyAssignmentSubmissionPayload,
  TuseMyStudyAssignmentItem,
} from '../../../types/mystudy-assignment';
import { useRecoilState } from 'recoil';
import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { assignmentGetRequest, assignmentSubmissionRequest } from './request';

export const useMyStudyAssignmentItem = (): TuseMyStudyAssignmentItem => {
  const [get, set] = useRecoilState(mystudyAssignmentState);
  return {
    getMyStudyAssignmentItem: get,
    setMyStudyAssignmentItem: (val) => set(val),
  };
};

export const useGetMyStudyAssignmentById = (
  id: string | number
): UseQueryResult<TMyStudyAssignmentResponse, TMetaErrorResponse> =>
  useQuery({
    queryKey: ['mystudy-assignment-get', id],
    queryFn: async () => await assignmentGetRequest(id),
  });

export const useUpdateSubmissionMyStudyAssigment = (): UseMutationResult<
  TMyStudyAssignmentResponse,
  TMetaErrorResponse,
  TMyStudyAssignmentSubmissionPayload,
  unknown
> =>
  useMutation({
    mutationKey: ['update-submission-assignment'],
    mutationFn: async (payload) => await assignmentSubmissionRequest(payload),
  });

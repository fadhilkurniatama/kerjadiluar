import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { TDiscussionResponse } from '../../../types/mystudy-discussions';
import { getStudikuDisscussionRequest } from './request';

export const useGetAllStudikuDiscussion = (
  subject_id: string,
  session_id: string
): UseQueryResult<TDiscussionResponse> =>
  useQuery({
    queryKey: ['get-discussion-by-session', subject_id, session_id],
    queryFn: async () =>
      await getStudikuDisscussionRequest(subject_id, session_id),
  });

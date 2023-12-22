import { UseQueryResult, useQuery } from '@tanstack/react-query';
import {
  TCommentResponse,
  TDiscussionResponse,
  TReplyResponse,
} from '../../../types/mystudy-discussions';
import {
  getStudikuDisscussionRequest,
  getComments,
  getReplies,
} from './request';

export const useGetAllStudikuDiscussion = (
  subject_id: string,
  session_id: string
): UseQueryResult<TDiscussionResponse> =>
  useQuery({
    queryKey: ['get-discussion-by-session', subject_id, session_id],
    queryFn: async () =>
      await getStudikuDisscussionRequest(subject_id, session_id),
  });

export const useGetComments = (
  subject_id: string,
  session_id: string,
  discussion_id: string
): UseQueryResult<TCommentResponse> =>
  useQuery({
    queryKey: [
      'get-sessions-discussions-comments-by-id',
      subject_id,
      session_id,
      discussion_id,
    ],
    queryFn: async () =>
      await getComments(subject_id, session_id, discussion_id),
  });

export const useGetReplies = (
  subject_id: string,
  session_id: string,
  discussion_id: string,
  comment_id: string
): UseQueryResult<TReplyResponse> =>
  useQuery({
    queryKey: [
      'get-sessions-discussions-comments-by-id',
      subject_id,
      session_id,
      discussion_id,
      comment_id,
    ],
    queryFn: async () =>
      await getReplies(subject_id, session_id, discussion_id, comment_id),
  });

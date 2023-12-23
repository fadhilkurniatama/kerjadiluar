import {
  UseMutationResult,
  UseQueryResult,
  useMutation,
  useQuery,
} from '@tanstack/react-query';
import {
  TCommentResponse,
  TCommentsPayload,
  TDiscussionResponse,
  TReplyResponse,
  TSingleCommentReplyResponse,
} from '../../../types/mystudy-discussions';
import {
  getStudikuDisscussionRequest,
  getComments,
  getReplies,
  getSingleComment,
  CreateComment,
  CreateReply,
} from './request';
import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { comment } from 'postcss';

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
      'get-sessions-discussions-replies-by-id',
      subject_id,
      session_id,
      discussion_id,
      comment_id,
    ],
    queryFn: async () =>
      await getReplies(subject_id, session_id, discussion_id, comment_id),
  });

export const useGetSingleComment = (
  subject_id: string,
  session_id: string,
  discussion_id: string,
  comment_id: string
): UseQueryResult<TSingleCommentReplyResponse> =>
  useQuery({
    queryKey: [
      'get-sessions-discussions-single-comment',
      subject_id,
      session_id,
      discussion_id,
      comment_id,
    ],
    queryFn: async () =>
      await getSingleComment(subject_id, session_id, discussion_id, comment_id),
  });

export const useCreateComment = (
  subject_id: string,
  session_id: string,
  discussion_id: string
): UseMutationResult<
  TCommentResponse,
  TMetaErrorResponse,
  TCommentsPayload
> => {
  return useMutation({
    mutationKey: ['create-comment', subject_id, session_id, discussion_id],
    mutationFn: async (payload) =>
      await CreateComment(subject_id, session_id, discussion_id, payload),
  });
};

export const useCreateReply = (
  subject_id: string,
  session_id: string,
  discussion_id: string,
  comment_id: string
): UseMutationResult<
  TCommentResponse,
  TMetaErrorResponse,
  TCommentsPayload
> => {
  return useMutation({
    mutationKey: [
      'create-comment',
      subject_id,
      session_id,
      discussion_id,
      comment_id,
    ],
    mutationFn: async (payload) =>
      await CreateReply(
        subject_id,
        session_id,
        discussion_id,
        comment_id,
        payload
      ),
  });
};

import {
  UseMutationResult,
  UseQueryResult,
  useMutation,
  useQuery,
} from '@tanstack/react-query';
import {
  TCommentResponse,
  TDiscussionDetailResponse,
  TDiscussionPayload,
  TDiscussionResponse,
} from '../../types/ruang-diskusi';
import {
  CreateDiscussion,
  DeleteDiscussion,
  UpdateDiscussion,
  getCommentByIdRequest,
  getDisscussionRequest,
} from './request';
import { TMetaErrorResponse, TMetaResponseSingle } from '@kampus-gratis/utils';

export const useGetAllDiscussion = (
  limit: string,
  order: string
): UseQueryResult<TDiscussionResponse> =>
  useQuery({
    queryKey: ['get-all-discussion', limit, order],
    queryFn: async () => await getDisscussionRequest(limit, order),
  });

export const useGetCommentById = (
  id: string
): UseQueryResult<TCommentResponse> =>
  useQuery({
    queryKey: ['comment-get-by-id', id],
    queryFn: async () => await getCommentByIdRequest(id),
  });

export const useCreateDiscussion = (): UseMutationResult<
  TDiscussionDetailResponse,
  TMetaErrorResponse,
  TDiscussionPayload,
  unknown
> => {
  return useMutation({
    mutationKey: ['create-discussion'],
    mutationFn: async (payload) => await CreateDiscussion(payload),
  });
};

export const useUpdateDiscussion = (
  id: string
): UseMutationResult<
  TDiscussionDetailResponse,
  TMetaErrorResponse,
  TDiscussionPayload
> => {
  return useMutation({
    mutationKey: ['update-discussion', id],
    mutationFn: async (payload) => await UpdateDiscussion(id, payload),
  });
};

export const useDeleteDiscussion = (
  id: string
): UseMutationResult<TDiscussionResponse, TMetaErrorResponse> => {
  return useMutation({
    mutationKey: ['delete-discussion', id],
    mutationFn: async () => await DeleteDiscussion(id),
  });
};

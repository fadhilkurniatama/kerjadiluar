import { serialize } from 'object-to-formdata';
import { api } from '../../config/api';
import {
  TCommentResponse,
  TDiscussionDetailResponse,
  TDiscussionPayload,
  TDiscussionResponse,
} from '../../types/ruang-diskusi';
import { DISCUSSION, DISCUSSION_FORUM } from '@kampus-gratis/utils';

export const getDisscussionRequest = async (
  limit: string,
  order?: string,
  session_id?: string,
  page?: string,
  title?: string
): Promise<TDiscussionResponse> => {
  const { data } = await api({
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    params: {
      limit,
      order,
      session_id,
      page,
      title,
    },
    url: '/v1/discussion',
  });
  return data;
};

export const getCommentByIdRequest = async (
  id: string
): Promise<TCommentResponse> => {
  const { data } = await api.get(`v1/discussion/forum/${id}`);
  return data;
};

export const CreateDiscussion = async (
  payload: TDiscussionPayload
): Promise<TDiscussionPayload> => {
  const { data } = await api({
    method: 'post',
    url: DISCUSSION,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    data: serialize(payload),
  });
  return data;
};

// export const CreateDiscussion = async (
//   payload: TDiscussionPayload
// ): Promise<TDiscussionDetailResponse> => {
//   const { data } = await api.post('/v1/discussion', serialize(payload));
//   return data;
// };

// export const UpdateDiscussion = async (
//   id: string,
//   payload: TDiscussionPayload
// ): Promise<TDiscussionDetailResponse> => {
//   const { data } = await api.post(
//     `/v1/discussion/forum/${id}`,
//     serialize(payload)
//   );
//   return data;
// };

export const UpdateDiscussion = async (
  id: string,
  payload: TDiscussionPayload
): Promise<TDiscussionPayload> => {
  const { data } = await api({
    method: 'put',
    url: `${DISCUSSION_FORUM}/${id}`,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    data: serialize(payload),
  });
  return data;
};

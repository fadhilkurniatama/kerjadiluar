import { serialize } from 'object-to-formdata';
import { api } from '../../config/api';
import {
  TCommentResponse,
  TCommentsPayload,
  TDiscussionDetailResponse,
  TDiscussionPayload,
  TDiscussionResponse,
  TReportPayload,
} from '../../types/ruang-diskusi';
import {
  DISCUSSION,
  DISCUSSION_COMMENT,
  DISCUSSION_COMMENT_REPORT,
  DISCUSSION_FORUM,
  DISCUSSION_FORUM_REPORT,
  DISCUSSION_LIKE,
  DISCUSSION_LIKE_COMMENT,
  DISCUSSION_LIKE_REPLY,
  DISCUSSION_REPLY,
  DISCUSSION_REPLY_REPORT,
  TMetaResponseSingle,
} from '@kampus-gratis/utils';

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
  // console.log(`serialize payload`, serialize(payload));
  const { data } = await api({
    method: 'post',
    url: DISCUSSION,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    data: payload,
  });
  return data;
};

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

export const DeleteDiscussion = async (
  id: string
): Promise<TDiscussionResponse> => {
  const { data } = await api({
    method: 'delete',
    url: `${DISCUSSION_FORUM}/${id}`,
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return data;
};

export const LikeDiscussion = async (
  id: string
): Promise<TDiscussionResponse> => {
  const { data } = await api({
    method: 'post',
    url: `${DISCUSSION_LIKE}/${id}`,
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return data;
};

export const ReportDiscussion = async (
  id: string,
  payload: TReportPayload
): Promise<TDiscussionResponse> => {
  const { data } = await api({
    method: 'post',
    url: `${DISCUSSION_FORUM_REPORT}/${id}`,
    headers: {
      'Content-Type': 'application/json',
    },
    data: serialize(payload),
  });
  return data;
};

export const CreateComment = async (
  id: string,
  payload: TCommentsPayload
): Promise<TCommentsPayload> => {
  const { data } = await api({
    method: 'post',
    url: `${DISCUSSION_COMMENT}/${id}`,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    data: serialize(payload),
  });
  return data;
};

export const UpdateComment = async (
  id: string,
  payload: TCommentsPayload
): Promise<TCommentsPayload> => {
  const { data } = await api({
    method: 'put',
    url: `${DISCUSSION_COMMENT}/${id}`,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    data: serialize(payload),
  });
  return data;
};

export const DeleteComment = async (
  id: string
): Promise<TDiscussionResponse> => {
  const { data } = await api({
    method: 'delete',
    url: `${DISCUSSION_COMMENT}/${id}`,
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return data;
};

export const LikeComment = async (id: string): Promise<TCommentResponse> => {
  const { data } = await api({
    method: 'post',
    url: `${DISCUSSION_LIKE_COMMENT}/${id}`,
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return data;
};

export const ReportComment = async (
  id: string,
  payload: TReportPayload
): Promise<TCommentResponse> => {
  const { data } = await api({
    method: 'post',
    url: `${DISCUSSION_COMMENT_REPORT}/${id}`,
    headers: {
      'Content-Type': 'application/json',
    },
    data: serialize(payload),
  });
  return data;
};

export const CreateReply = async (
  id: string,
  payload: TCommentsPayload
): Promise<TCommentsPayload> => {
  const { data } = await api({
    method: 'post',
    url: `${DISCUSSION_REPLY}/${id}`,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    data: serialize(payload),
  });
  return data;
};

export const UpdateReply = async (
  id: string,
  payload: TCommentsPayload
): Promise<TCommentsPayload> => {
  const { data } = await api({
    method: 'put',
    url: `${DISCUSSION_REPLY}/${id}`,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    data: serialize(payload),
  });
  return data;
};

export const DeleteReply = async (id: string): Promise<TCommentResponse> => {
  const { data } = await api({
    method: 'delete',
    url: `${DISCUSSION_REPLY}/${id}`,
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return data;
};

export const LikeReply = async (id: string): Promise<TCommentResponse> => {
  const { data } = await api({
    method: 'post',
    url: `${DISCUSSION_LIKE_REPLY}/${id}`,
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return data;
};

export const ReportReply = async (
  id: string,
  payload: TReportPayload
): Promise<TCommentResponse> => {
  const { data } = await api({
    method: 'post',
    url: `${DISCUSSION_REPLY_REPORT}/${id}`,
    headers: {
      'Content-Type': 'application/json',
    },
    data: serialize(payload),
  });
  return data;
};

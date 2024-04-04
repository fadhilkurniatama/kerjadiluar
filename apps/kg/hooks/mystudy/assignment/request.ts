import { STUDI_KU_ASSIGNMENT_SESSION } from '@kampus-gratis/utils';
import { serialize } from 'object-to-formdata';
import { api } from '../../../config/api/apiConfig';
import {
  TListAssignmentResponse,
  TMyStudyAssignmentResponse,
  TMyStudyAssignmentSubmissionPayload,
} from '../../../types/mystudy-assignment';

export const assignmentGetListRequest = async (
  subject_id: string | number,
  session_id: string | number
): Promise<TListAssignmentResponse> => {
  const { data } = await api.get(`v2/my-study/subjects/${subject_id}/sessions/${session_id}/assignments`);
  return data;
}

export const assignmentGetRequest = async (
  id: string | number
): Promise<TMyStudyAssignmentResponse> => {
  const { data } = await api.get(`${STUDI_KU_ASSIGNMENT_SESSION}/${id}`);
  return data;
};

export const assignmentSubmissionRequest = async (
  payload: TMyStudyAssignmentSubmissionPayload
): Promise<TMyStudyAssignmentResponse> => {
  const { data } = await api.put(
    `${STUDI_KU_ASSIGNMENT_SESSION}/${payload.id}/submission`,
    serialize(payload.req)
  );
  return data;
};

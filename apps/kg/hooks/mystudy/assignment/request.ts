import { serialize } from 'object-to-formdata';
import {
  TMyStudyAssignmentResponse,
  TMyStudyAssignmentSubmissionPayload,
} from '../../../types/mystudy-assignment';
import { api } from '../../../config/api/apiConfig';
import { STUDI_KU_ASSIGNMENT_SESSION } from '@kampus-gratis/utils';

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

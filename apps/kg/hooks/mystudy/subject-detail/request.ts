import { STUDI_KU_SUBJECT_SESSIONS } from '@kampus-gratis/utils';
import { api } from '../../../config/api/apiConfig';
import { TSubjectDetailsResponse } from "../../../types/subjectDetails";

export const subjectDetailsGetRequest = async (
  id: string | number,
): Promise<TSubjectDetailsResponse> => {
  const { data } = await api.get(`${STUDI_KU_SUBJECT_SESSIONS}/${id}/sessions`);
  return data;
};

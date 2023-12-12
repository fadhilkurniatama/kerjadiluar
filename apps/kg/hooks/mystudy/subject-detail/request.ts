import { STUDI_KU_SUBJECTS_v2, STUDI_KU_v2 } from '@kampus-gratis/utils';
import { api } from '../../../config/api/apiConfig';
import {
  TSubjectDetailsResponse,
  TSubjectSessionsResponse,
} from '../../../types/subjectDetails';

export const subjectDetailsGetRequest = async (
  id: string | number
): Promise<TSubjectSessionsResponse> => {
  const { data } = await api.get(`${STUDI_KU_SUBJECTS_v2}/${id}/sessions`);
  return data;
};

// import { STUDI_KU_SUBJECTS_v2 } from '@kampus-gratis/utils';
import { TSubjectSessionsResponse } from '@kampus-gratis/apps/kg/types/subjectDetails';
import { api } from '../../../config/api/apiConfig';

export const subjectDetailsGetRequest = async (
  subject_id: string | number
): Promise<TSubjectSessionsResponse> => {
  const { data } = await api.get(
    `/v3/my-study/subjects/${subject_id}/sessions`
  );
  return data;
};

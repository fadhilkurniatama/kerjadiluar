// UNTUK DATA DINAMIS (API)
// UNTUK DATA DINAMIS (API)
// UNTUK DATA DINAMIS (API)

import { STUDI_KU_QUIZ_SUBMIT } from '@kampus-gratis/utils';
import { api } from '../../../config';
import {
  TQuizDescResponse,
  TQuizSubmitPayload,
  TQuizSubmitResponse,
} from '@kampus-gratis/apps/kg/types/quiz';

export const quizDescGetRequest = async (
  subject_id: string,
  session_id: string,
  id: string | number
): Promise<TQuizDescResponse> => {
  const { data } = await api.get(
    `v2/tes-kepemimpinan/subjects/${subject_id}/sessions/${session_id}/quizzes/${id}`
  );
  return data;
};

export const quizSubmitRequest = async (
  payload: TQuizSubmitPayload
): Promise<TQuizSubmitResponse> => {
  const { data } = await api.post(
    `${STUDI_KU_QUIZ_SUBMIT}/${payload.id}`, // sementara pakai ini dulu biar kebaca
    // `${TES_KEPEMIMPINAN_QUIZ_SUBMIT}/${payload.id}`,
    payload.req
  );
  return data;
};

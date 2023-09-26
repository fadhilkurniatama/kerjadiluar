import { STUDI_KU_QUIZ_DESCRIPTION } from '@kampus-gratis/utils';
import { api } from '../../../config';
import {
  TQuizDescResponse,
  TQuizSubmitPayload,
  TQuizSubmitResponse,
  TQuizTakeResponse,
} from '../../../types/quiz';

export const quizDescGetRequest = async (
  id: string | number
): Promise<TQuizDescResponse> => {
  const { data } = await api.get(`${STUDI_KU_QUIZ_DESCRIPTION}/${id}`);
  return data;
};

export const quizTakeGetRequest = async (
  id: string | number
): Promise<TQuizTakeResponse> => {
  const { data } = await api.get(`/studi-ku/quiz/take/${id}`);
  return data;
};

export const quizSubmitRequest = async (
  payload: TQuizSubmitPayload
): Promise<TQuizSubmitResponse> => {
  const { data } = await api.post(
    `/studi-ku/quiz/submit/${payload.id}`,
    JSON.stringify(payload.req)
  );
  return data;
};

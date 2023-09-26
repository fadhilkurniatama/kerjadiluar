import { STUDI_KU_QUIZ_DESCRIPTION } from '@kampus-gratis/utils';
import { api } from '../../../config';
import { TQuizDescResponse } from '../../../types/quiz';

export const quizDescGetRequest = async (
  id: string | number
): Promise<TQuizDescResponse> => {
  const { data } = await api.get(`${STUDI_KU_QUIZ_DESCRIPTION}/${id}`);
  return data;
};

'use client';

import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { TQuizDescResponse } from '../../../types/quiz';
import { quizDescGetRequest } from './request';

export const useGetQuizDescById = (
  id: string | number
): UseQueryResult<TQuizDescResponse, TMetaErrorResponse> =>
  useQuery({
    queryKey: ['quiz-description-get', id],
    queryFn: async () => await quizDescGetRequest(id),
  });

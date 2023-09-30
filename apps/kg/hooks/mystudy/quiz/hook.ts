'use client';

import { TMetaErrorResponse } from '@kampus-gratis/utils';
import {
  UseMutationResult,
  UseQueryResult,
  useMutation,
  useQuery,
} from '@tanstack/react-query';
import {
  TQuizDescResponse,
  TQuizSubmitPayload,
  TQuizSubmitResponse,
  TQuizTakeResponse,
  TUseRemaingTimeQuiz,
} from '../../../types/quiz';
import {
  quizDescGetRequest,
  quizSubmitRequest,
  quizTakeGetRequest,
} from './request';
import { useRecoilState } from 'recoil';
import { remainingTime } from '../../../recoil/atoms/quiz';

export const useGetQuizDescById = (
  id: string | number
): UseQueryResult<TQuizDescResponse, TMetaErrorResponse> =>
  useQuery({
    queryKey: ['quiz-description-get', id],
    queryFn: async () => await quizDescGetRequest(id),
  });

// SERVICE API HOOKS

export const useGetQuizTakeById = (
  id: string | number
): UseQueryResult<TQuizTakeResponse, TMetaErrorResponse> =>
  useQuery({
    queryKey: ['quiz-take-get', id],
    queryFn: async () => await quizTakeGetRequest(id),
  });

export const useSubmitQuiz = (): UseMutationResult<
  TQuizSubmitResponse,
  TMetaErrorResponse,
  TQuizSubmitPayload,
  unknown
> =>
  useMutation({
    mutationKey: ['submit-quiz'],
    mutationFn: async (payload) => await quizSubmitRequest(payload),
  });

export const useRemainingTimeQuiz = (): TUseRemaingTimeQuiz => {
  const [get, set] = useRecoilState(remainingTime);

  return {
    setRemainingTime: (val: number) => set(val),
    getRemainingTime: get,
  };
};

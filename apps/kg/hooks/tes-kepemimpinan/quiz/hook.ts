import {
  TQuizDescResponse,
  TQuizQuitPopup,
  TQuizSubmitPayload,
  TQuizSubmitResponse,
  TQuizTakeResponse,
} from '@kampus-gratis/apps/kg/types/quiz';
import { TMetaErrorResponse } from '@kampus-gratis/utils';
import {
  useMutation,
  UseMutationResult,
  useQuery,
  UseQueryResult,
} from '@tanstack/react-query';
import { quizDescGetRequest, quizSubmitRequest } from './request';
import { quizOsisDummyData } from '@kampus-gratis/apps/kg/modules/tes-kepemimpinan/constant';
import { quizTakeGetRequest } from '../../mystudy/quiz/request';
import { useRecoilState } from 'recoil';
import { quizQuitPopupState } from '@kampus-gratis/apps/kg/recoil/atoms/quiz';

export const useGetQuizDescById = () => {
  return {
    data: quizOsisDummyData,
    isLoading: false,
  };
};

// ====================================
// UNTUK DATA DINAMIS (API) start

// export const useGetQuizDescById = (
//   subject_id: string,
//   session_id: string,
//   id: string | number
// ): UseQueryResult<TQuizDescResponse, TMetaErrorResponse> =>
//   useQuery({
//     queryKey: ['quiz-description-get', id],
//     queryFn: async () => await quizDescGetRequest(subject_id, session_id, id),
//   });

// SERVICE API HOOKS

export const useGetQuizTakeById = (
  id: string | number
): UseQueryResult<TQuizTakeResponse, TMetaErrorResponse> => {
  return useQuery({
    queryKey: ['quiz-take-get', id],
    queryFn: async () => await quizTakeGetRequest(id),
    refetchOnReconnect: false,
    retry: false,
    refetchOnWindowFocus: false,
  });
};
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

export const useQuizQuitPopup = () => {
  const [get, set] = useRecoilState(quizQuitPopupState);
  return {
    getQuizQuitPopup: get,
    setQuizQuitPopup: (val: TQuizQuitPopup) => set(val),
  };
};

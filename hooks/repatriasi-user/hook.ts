import { useQuery, useMutation } from '@tanstack/react-query';
import { getKontrakInfo, getChecklistKepulangan, getExitInterviewQuestions, submitExitInterview } from './request';
import { TExitInterviewForm } from './type.d';

export function useKontrakInfo() {
  return useQuery({ queryKey: ['repatriasi', 'kontrak'], queryFn: getKontrakInfo });
}

export function useChecklistKepulangan() {
  return useQuery({ queryKey: ['repatriasi', 'checklist'], queryFn: getChecklistKepulangan });
}

export function useExitInterviewQuestions() {
  return useQuery({ queryKey: ['repatriasi', 'questions'], queryFn: getExitInterviewQuestions });
}

export function useSubmitExitInterview() {
  return useMutation({ mutationFn: (form: TExitInterviewForm) => submitExitInterview(form) });
}

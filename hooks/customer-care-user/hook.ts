import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTikets, createTiket, getFaqs } from './request';
import { TTiketForm } from './type.d';

export function useTiketsUser() {
  return useQuery({ queryKey: ['tikets-user'], queryFn: getTikets });
}

export function useCreateTiketUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (form: TTiketForm) => createTiket(form),
    onSuccess: () => qc.invalidateQueries(['tikets-user']),
  });
}

export function useFaqsUser() {
  return useQuery({ queryKey: ['faqs-user'], queryFn: getFaqs });
}

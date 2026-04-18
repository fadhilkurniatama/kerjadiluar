import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCv, getPortofolio, addPortofolio, deletePortofolio } from './request';
import { TPortofolioForm } from './type.d';

export function useCv() {
  return useQuery({ queryKey: ['cv'], queryFn: getCv });
}

export function usePortofolio() {
  return useQuery({ queryKey: ['portofolio'], queryFn: getPortofolio });
}

export function useAddPortofolio() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (form: TPortofolioForm) => addPortofolio(form),
    onSuccess: () => qc.invalidateQueries(['portofolio']),
  });
}

export function useDeletePortofolio() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deletePortofolio(id),
    onSuccess: () => qc.invalidateQueries(['portofolio']),
  });
}

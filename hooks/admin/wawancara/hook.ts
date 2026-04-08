import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getWawancara,
  getWawancaraById,
  createWawancara,
  updateWawancaraResult,
  cancelWawancara,
} from './request';
import { TWawancaraFilters, TWawancaraForm } from './type.d';

export function useWawancara(filters?: TWawancaraFilters) {
  return useQuery({
    queryKey: ['admin-wawancara', filters],
    queryFn: () => getWawancara(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useWawancaraDetail(id: string) {
  return useQuery({
    queryKey: ['admin-wawancara', id],
    queryFn: () => getWawancaraById(id),
    enabled: !!id,
  });
}

export function useCreateWawancara() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TWawancaraForm) => createWawancara(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-wawancara'] });
    },
  });
}

export function useUpdateResult() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      result,
      notes,
    }: {
      id: string;
      result: 'passed' | 'failed';
      notes: string;
    }) => updateWawancaraResult(id, result, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-wawancara'] });
    },
  });
}

export function useCancelWawancara() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) =>
      cancelWawancara(id, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-wawancara'] });
    },
  });
}

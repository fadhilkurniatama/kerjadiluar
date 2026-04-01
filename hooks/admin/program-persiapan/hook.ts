import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getProgram,
  getProgramById,
  createProgram,
  updateProgram,
  deleteProgram,
} from './request';
import { TProgramFilters, TProgramForm } from './type.d';

export function useProgram(filters?: TProgramFilters) {
  return useQuery({
    queryKey: ['admin-program-persiapan', filters],
    queryFn: () => getProgram(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useProgramDetail(id: string) {
  return useQuery({
    queryKey: ['admin-program-persiapan', id],
    queryFn: () => getProgramById(id),
    enabled: !!id,
  });
}

export function useCreateProgram() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TProgramForm) => createProgram(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-program-persiapan'] });
    },
  });
}

export function useUpdateProgram() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TProgramForm }) =>
      updateProgram(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-program-persiapan'] });
    },
  });
}

export function useDeleteProgram() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteProgram(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-program-persiapan'] });
    },
  });
}

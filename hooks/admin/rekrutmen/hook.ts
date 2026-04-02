import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getRekrutmen,
  getRekrutmenById,
  createRekrutmen,
  updateRekrutmen,
  deleteRekrutmen,
} from './request';
import { TRekrutmenFilters, TRekrutmenForm } from './type.d';

export function useRekrutmen(filters?: TRekrutmenFilters) {
  return useQuery({
    queryKey: ['admin-rekrutmen', filters],
    queryFn: () => getRekrutmen(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useRekrutmenDetail(id: string) {
  return useQuery({
    queryKey: ['admin-rekrutmen', id],
    queryFn: () => getRekrutmenById(id),
    enabled: !!id,
  });
}

export function useCreateRekrutmen() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TRekrutmenForm) => createRekrutmen(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-rekrutmen'] });
    },
  });
}

export function useUpdateRekrutmen() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TRekrutmenForm }) =>
      updateRekrutmen(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-rekrutmen'] });
    },
  });
}

export function useDeleteRekrutmen() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteRekrutmen(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-rekrutmen'] });
    },
  });
}

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getPelatihan,
  getPelatihanById,
  createPelatihan,
  updatePelatihan,
  deletePelatihan,
  getPelatihanProgress,
} from './request';
import { TPelatihanFilters, TPelatihanForm } from './type.d';

export function usePelatihan(filters?: TPelatihanFilters) {
  return useQuery({
    queryKey: ['admin-pelatihan', filters],
    queryFn: () => getPelatihan(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function usePelatihanDetail(id: string) {
  return useQuery({
    queryKey: ['admin-pelatihan', id],
    queryFn: () => getPelatihanById(id),
    enabled: !!id,
  });
}

export function useCreatePelatihan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TPelatihanForm) => createPelatihan(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-pelatihan'] });
    },
  });
}

export function useUpdatePelatihan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TPelatihanForm }) =>
      updatePelatihan(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-pelatihan'] });
    },
  });
}

export function useDeletePelatihan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deletePelatihan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-pelatihan'] });
    },
  });
}

export function usePelatihanProgress(pelatihanId: string) {
  return useQuery({
    queryKey: ['admin-pelatihan-progress', pelatihanId],
    queryFn: () => getPelatihanProgress(pelatihanId),
    enabled: !!pelatihanId,
  });
}

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getPembekalan,
  getPembekalanById,
  createPembekalan,
  updatePembekalan,
  deletePembekalan,
  getPembekalanProgress,
} from './request';
import { TPembekalanForm } from './type.d';

export function usePembekalan() {
  return useQuery({
    queryKey: ['admin-pembekalan'],
    queryFn: () => getPembekalan(),
    staleTime: 2 * 60 * 1000,
  });
}

export function usePembekalanDetail(id: string) {
  return useQuery({
    queryKey: ['admin-pembekalan', id],
    queryFn: () => getPembekalanById(id),
    enabled: !!id,
  });
}

export function useCreatePembekalan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TPembekalanForm) => createPembekalan(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-pembekalan'] });
    },
  });
}

export function useUpdatePembekalan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TPembekalanForm }) =>
      updatePembekalan(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-pembekalan'] });
    },
  });
}

export function useDeletePembekalan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deletePembekalan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-pembekalan'] });
    },
  });
}

export function usePembekalanProgress(pembekalanId: string) {
  return useQuery({
    queryKey: ['admin-pembekalan-progress', pembekalanId],
    queryFn: () => getPembekalanProgress(pembekalanId),
    enabled: !!pembekalanId,
  });
}

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getLowongan,
  getLowonganById,
  createLowongan,
  updateLowongan,
  deleteLowongan,
} from './request';
import { TLowonganFilters, TLowonganForm } from './type.d';

export function useLowongan(filters?: TLowonganFilters) {
  return useQuery({
    queryKey: ['admin-lowongan', filters],
    queryFn: () => getLowongan(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useLowonganDetail(id: string) {
  return useQuery({
    queryKey: ['admin-lowongan', id],
    queryFn: () => getLowonganById(id),
    enabled: !!id,
  });
}

export function useCreateLowongan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TLowonganForm) => createLowongan(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-lowongan'] });
    },
  });
}

export function useUpdateLowongan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TLowonganForm }) =>
      updateLowongan(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-lowongan'] });
    },
  });
}

export function useDeleteLowongan() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteLowongan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-lowongan'] });
    },
  });
}

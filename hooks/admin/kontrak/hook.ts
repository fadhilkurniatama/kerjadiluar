import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getKontrak,
  getKontrakById,
  createKontrak,
  updateKontrak,
  deleteKontrak,
  updateKontrakStatus,
} from './request';
import { TKontrakFilters, TKontrakForm, TKontrakStatus } from './type.d';

export function useKontrak(filters?: TKontrakFilters) {
  return useQuery({
    queryKey: ['admin-kontrak', filters],
    queryFn: () => getKontrak(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useKontrakDetail(id: string) {
  return useQuery({
    queryKey: ['admin-kontrak', id],
    queryFn: () => getKontrakById(id),
    enabled: !!id,
  });
}

export function useCreateKontrak() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TKontrakForm) => createKontrak(data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['admin-kontrak'] }),
  });
}

export function useUpdateKontrak() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TKontrakForm }) =>
      updateKontrak(id, data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['admin-kontrak'] }),
  });
}

export function useDeleteKontrak() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteKontrak(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['admin-kontrak'] }),
  });
}

export function useUpdateKontrakStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: TKontrakStatus }) =>
      updateKontrakStatus(id, status),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['admin-kontrak'] }),
  });
}

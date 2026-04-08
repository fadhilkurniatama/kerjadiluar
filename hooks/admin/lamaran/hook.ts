import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { TLamaran, TLamaranDetail, TLamaranFilters, TLamaranUpdateStatus } from './type';
import { getLamaran, getLamaranById, updateLamaranStatus, deleteLamaran } from './request';
import { PaginatedResponse } from '@/types/common';

export function useLamaran(filters?: TLamaranFilters) {
  return useQuery<PaginatedResponse<TLamaran>>({
    queryKey: ['lamaran', filters],
    queryFn: () => getLamaran(filters),
  });
}

export function useLamaranDetail(id: string) {
  return useQuery<TLamaranDetail>({
    queryKey: ['lamaran', id],
    queryFn: () => getLamaranById(id),
    enabled: !!id,
  });
}

export function useUpdateLamaranStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TLamaranUpdateStatus }) =>
      updateLamaranStatus(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lamaran'] });
    },
  });
}

export function useDeleteLamaran() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteLamaran(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lamaran'] });
    },
  });
}

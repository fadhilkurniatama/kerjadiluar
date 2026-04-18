import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTikets, updateTiketStatus, getWellbeing } from './request';
import { TTiketFilters, TTiketStatus, TWellbeingFilters } from './type.d';

export function useTikets(filters?: TTiketFilters) {
  return useQuery({
    queryKey: ['admin-tikets', filters],
    queryFn: () => getTikets(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useUpdateTiket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status, assignedTo }: { id: string; status: TTiketStatus; assignedTo?: string }) =>
      updateTiketStatus(id, status, assignedTo),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-tikets'] }),
  });
}

export function useWellbeing(filters?: TWellbeingFilters) {
  return useQuery({
    queryKey: ['admin-wellbeing', filters],
    queryFn: () => getWellbeing(filters),
    staleTime: 2 * 60 * 1000,
  });
}

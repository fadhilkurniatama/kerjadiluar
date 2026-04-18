import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getRepatriasi, updateRepatirasStatus, getExitInterviews, getAlumni } from './request';
import { TRepatirasFilters, TRepatirasStatus } from './type.d';

export function useRepatriasi(filters?: TRepatirasFilters) {
  return useQuery({
    queryKey: ['admin-repatriasi', filters],
    queryFn: () => getRepatriasi(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useUpdateRepatirasStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status, ticketInfo }: { id: string; status: TRepatirasStatus; ticketInfo?: string }) =>
      updateRepatirasStatus(id, status, ticketInfo),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-repatriasi'] }),
  });
}

export function useExitInterviews() {
  return useQuery({
    queryKey: ['admin-exit-interviews'],
    queryFn: getExitInterviews,
    staleTime: 5 * 60 * 1000,
  });
}

export function useAlumni() {
  return useQuery({
    queryKey: ['admin-alumni'],
    queryFn: getAlumni,
    staleTime: 5 * 60 * 1000,
  });
}

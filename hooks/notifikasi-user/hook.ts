import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getNotifikasi, markAsRead, markAllAsRead } from './request';

export function useNotifikasi() {
  return useQuery({ queryKey: ['notifikasi'], queryFn: getNotifikasi });
}

export function useMarkAsRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => markAsRead(id),
    onSuccess: () => qc.invalidateQueries(['notifikasi']),
  });
}

export function useMarkAllAsRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: markAllAsRead,
    onSuccess: () => qc.invalidateQueries(['notifikasi']),
  });
}

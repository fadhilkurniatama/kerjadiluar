import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getTes,
  getTesById,
  createTes,
  updateTes,
  deleteTes,
  exportTesResults,
} from './request';
import { TTesFilters, TTesForm } from './type.d';

export function useTes(filters?: TTesFilters) {
  return useQuery({
    queryKey: ['admin-tes-sertifikasi', filters],
    queryFn: () => getTes(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useTesDetail(id: string) {
  return useQuery({
    queryKey: ['admin-tes-sertifikasi', id],
    queryFn: () => getTesById(id),
    enabled: !!id,
  });
}

export function useCreateTes() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: TTesForm) => createTes(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-tes-sertifikasi'] });
    },
  });
}

export function useUpdateTes() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TTesForm }) =>
      updateTes(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-tes-sertifikasi'] });
    },
  });
}

export function useDeleteTes() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteTes(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-tes-sertifikasi'] });
    },
  });
}

export function useExportResults() {
  return useMutation({
    mutationFn: (tesId: string) => exportTesResults(tesId),
  });
}

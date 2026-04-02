import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getKomunitas,
  getKomunitasById,
  createKomunitas,
  updateKomunitas,
  deleteKomunitas,
  hidePost,
  flagPost,
  deletePost,
  publishPost,
} from './request';
import { TKomunitasFilters, TKomunitasForm } from './type';

export function useKomunitas(filters?: TKomunitasFilters) {
  return useQuery({
    queryKey: ['komunitas', filters],
    queryFn: () => getKomunitas(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useKomunitasDetail(id: string) {
  return useQuery({
    queryKey: ['komunitas-detail', id],
    queryFn: () => getKomunitasById(id),
    staleTime: 5 * 60 * 1000,
    enabled: !!id,
  });
}

export function useCreateKomunitas() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createKomunitas,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['komunitas'] });
    },
  });
}

export function useUpdateKomunitas() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TKomunitasForm }) =>
      updateKomunitas(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['komunitas'] });
      queryClient.invalidateQueries({
        queryKey: ['komunitas-detail', variables.id],
      });
    },
  });
}

export function useDeleteKomunitas() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteKomunitas,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['komunitas'] });
    },
  });
}

export function useHidePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: hidePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['komunitas-detail'] });
    },
  });
}

export function useFlagPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: flagPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['komunitas-detail'] });
    },
  });
}

export function useDeletePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['komunitas-detail'] });
      queryClient.invalidateQueries({ queryKey: ['komunitas'] });
    },
  });
}

export function usePublishPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: publishPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['komunitas-detail'] });
    },
  });
}

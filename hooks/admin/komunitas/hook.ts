import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getKomunitas,
  createKomunitas,
  updateKomunitas,
  deleteKomunitas,
  getPosts,
  moderatePost,
} from './request';
import { TKomunitasFilters, TKomunitasForm, TPostFilters } from './type.d';

export function useKomunitas(filters?: TKomunitasFilters) {
  return useQuery({
    queryKey: ['admin-komunitas', filters],
    queryFn: () => getKomunitas(filters),
    staleTime: 0,
  });
}

export function useCreateKomunitas() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (form: TKomunitasForm) => createKomunitas(form),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-komunitas'] }),
  });
}

export function useUpdateKomunitas() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, form }: { id: string; form: TKomunitasForm }) =>
      updateKomunitas(id, form),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-komunitas'] }),
  });
}

export function useDeleteKomunitas() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteKomunitas(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-komunitas'] }),
  });
}

export function usePosts(filters?: TPostFilters) {
  return useQuery({
    queryKey: ['admin-posts', filters],
    queryFn: () => getPosts(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useModeratePost() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      action,
    }: {
      id: string;
      action: 'hide' | 'flag' | 'publish' | 'delete';
    }) => moderatePost(id, action),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-posts'] }),
  });
}

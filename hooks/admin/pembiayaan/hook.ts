import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getSkema,
  createSkema,
  updateSkema,
  deleteSkema,
  getPengajuan,
  approvePengajuan,
  rejectPengajuan,
} from './request';
import { TPembiayaanSkemaForm, TPengajuanFilters } from './type.d';

export function usePembiayaanSkema() {
  return useQuery({
    queryKey: ['admin-pembiayaan-skema'],
    queryFn: getSkema,
    staleTime: 2 * 60 * 1000,
  });
}

export function usePembiayaanPengajuan(filters?: TPengajuanFilters) {
  return useQuery({
    queryKey: ['admin-pembiayaan-pengajuan', filters],
    queryFn: () => getPengajuan(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useCreateSkema() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: TPembiayaanSkemaForm) => createSkema(data),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['admin-pembiayaan-skema'] }),
  });
}

export function useUpdateSkema() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TPembiayaanSkemaForm }) =>
      updateSkema(id, data),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['admin-pembiayaan-skema'] }),
  });
}

export function useDeleteSkema() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteSkema(id),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['admin-pembiayaan-skema'] }),
  });
}

export function useApprovePengajuan() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, notes }: { id: string; notes?: string }) =>
      approvePengajuan(id, notes),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['admin-pembiayaan-pengajuan'] }),
  });
}

export function useRejectPengajuan() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, notes }: { id: string; notes: string }) =>
      rejectPengajuan(id, notes),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['admin-pembiayaan-pengajuan'] }),
  });
}

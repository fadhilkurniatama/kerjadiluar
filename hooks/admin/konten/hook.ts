import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getCaraKerja,
  createCaraKerja,
  updateCaraKerja,
  deleteCaraKerja,
  getSolusi,
  createSolusi,
  updateSolusi,
  deleteSolusi,
  getFaqs,
  createFaq,
  updateFaq,
  deleteFaq,
} from './request';
import { TCaraKerjaForm, TSolusiForm, TFaqForm } from './type.d';

export function useCaraKerja() {
  return useQuery({
    queryKey: ['admin', 'konten', 'cara-kerja'],
    queryFn: getCaraKerja,
  });
}

export function useCreateCaraKerja() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (form: TCaraKerjaForm) => createCaraKerja(form),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['admin', 'konten', 'cara-kerja'] }),
  });
}

export function useUpdateCaraKerja() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, form }: { id: string; form: Partial<TCaraKerjaForm> }) =>
      updateCaraKerja(id, form),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['admin', 'konten', 'cara-kerja'] }),
  });
}

export function useDeleteCaraKerja() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteCaraKerja(id),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['admin', 'konten', 'cara-kerja'] }),
  });
}

export function useSolusi() {
  return useQuery({
    queryKey: ['admin', 'konten', 'solusi'],
    queryFn: getSolusi,
  });
}

export function useCreateSolusi() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (form: TSolusiForm) => createSolusi(form),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['admin', 'konten', 'solusi'] }),
  });
}

export function useUpdateSolusi() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, form }: { id: string; form: Partial<TSolusiForm> }) =>
      updateSolusi(id, form),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['admin', 'konten', 'solusi'] }),
  });
}

export function useDeleteSolusi() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteSolusi(id),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['admin', 'konten', 'solusi'] }),
  });
}

export function useFaqs() {
  return useQuery({ queryKey: ['admin', 'konten', 'faqs'], queryFn: getFaqs });
}

export function useCreateFaq() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (form: TFaqForm) => createFaq(form),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['admin', 'konten', 'faqs'] }),
  });
}

export function useUpdateFaq() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, form }: { id: string; form: Partial<TFaqForm> }) =>
      updateFaq(id, form),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['admin', 'konten', 'faqs'] }),
  });
}

export function useDeleteFaq() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteFaq(id),
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: ['admin', 'konten', 'faqs'] }),
  });
}

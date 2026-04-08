import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getPaket,
  createPaket,
  updatePaket,
  deletePaket,
  getPaymentHistory,
  exportPayments,
} from './request';
import { TPaketForm, TPaymentFilters } from './type.d';

export function usePaket() {
  return useQuery({
    queryKey: ['admin-paket'],
    queryFn: getPaket,
    staleTime: 2 * 60 * 1000,
  });
}

export function usePaymentHistory(filters?: TPaymentFilters) {
  return useQuery({
    queryKey: ['admin-payment-history', filters],
    queryFn: () => getPaymentHistory(filters),
    staleTime: 2 * 60 * 1000,
  });
}

export function useCreatePaket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: TPaketForm) => createPaket(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-paket'] }),
  });
}

export function useUpdatePaket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: TPaketForm }) =>
      updatePaket(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-paket'] }),
  });
}

export function useDeletePaket() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deletePaket(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-paket'] }),
  });
}

export function useExportPayments() {
  return useMutation({ mutationFn: exportPayments });
}

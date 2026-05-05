import { api } from '@/config/api/apiConfig';
import { TPaket, TPaketForm, TPaymentHistory, TPaymentFilters } from './type.d';
import { PaginatedResponse } from '@/types/common';


export async function getPaket(): Promise<TPaket[]> {
  const res = await api.get('/admin/paket');
  return res.data.data;
}

export async function createPaket(data: TPaketForm): Promise<TPaket> {
  const res = await api.post('/admin/paket', data);
  return res.data.data;
}

export async function updatePaket(id: string, data: TPaketForm): Promise<TPaket> {
  const res = await api.put(`/admin/paket/${id}`, data);
  return res.data.data;
}

export async function deletePaket(id: string): Promise<void> {
  await api.delete(`/admin/paket/${id}`);
}

export async function getPaymentHistory(filters?: TPaymentFilters): Promise<PaginatedResponse<TPaymentHistory>> {
  const res = await api.get('/admin/paket/payments', { params: filters });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}

export async function exportPayments(): Promise<string> {
  const res = await api.get('/admin/paket/payments/export');
  return res.data.data;
}

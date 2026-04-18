import { api } from '@/config/api/apiConfig';
import { TPaket, TPaketForm, TPaymentHistory, TPaymentFilters } from './type.d';
import { PaginatedResponse } from '@/types/common';


export async function getPaket(): Promise<TPaket[]> {
  const res = await api.get('/paket');
  return res.data.data;
}

export async function createPaket(data: TPaketForm): Promise<TPaket> {
  const res = await api.post('/paket', data);
  return res.data.data;
}

export async function updatePaket(id: string, data: TPaketForm): Promise<TPaket> {
  const res = await api.put(`/paket/${id}`, data);
  return res.data.data;
}

export async function deletePaket(id: string): Promise<void> {
  await api.delete(`/paket/${id}`);
}

export async function getPaymentHistory(filters?: TPaymentFilters): Promise<PaginatedResponse<TPaymentHistory>> {
  const res = await api.get('/paket/payments', { params: filters });
  return res.data;
}

export async function exportPayments(): Promise<string> {
  const res = await api.get('/paket/payments/export');
  return res.data.data;
}

import { api } from '@/config/api/apiConfig';
import { TTiket, TTiketFilters, TWellbeing, TWellbeingFilters, TTiketStatus } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getTikets(filters?: TTiketFilters): Promise<PaginatedResponse<TTiket>> {
  const res = await api.get('/admin/customer-care', { params: filters });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}

export async function updateTiketStatus(id: string, status: TTiketStatus, assignedTo?: string): Promise<void> {
  await api.put(`/admin/customer-care/${id}`, { status, assignedTo });
}

export async function getWellbeing(filters?: TWellbeingFilters): Promise<PaginatedResponse<TWellbeing>> {
  const res = await api.get('/admin/customer-care', { params: { ...filters, tipe: 'wellbeing' } });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}

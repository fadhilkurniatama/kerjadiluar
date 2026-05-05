import { api } from '@/config/api/apiConfig';
import { TRekrutmen, TRekrutmenDetail, TRekrutmenFilters, TRekrutmenForm } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getRekrutmen(filters?: TRekrutmenFilters): Promise<PaginatedResponse<TRekrutmen>> {
  const res = await api.get('/admin/rekrutmen', { params: filters });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}

export async function getRekrutmenById(id: string): Promise<TRekrutmenDetail | null> {
  const res = await api.get(`/admin/rekrutmen/${id}`);
  return res.data.data ?? null;
}

export async function createRekrutmen(data: TRekrutmenForm): Promise<TRekrutmen> {
  const res = await api.post('/admin/rekrutmen', data);
  return res.data.data;
}

export async function updateRekrutmen(id: string, data: TRekrutmenForm): Promise<TRekrutmen> {
  const res = await api.put(`/admin/rekrutmen/${id}`, data);
  return res.data.data;
}

export async function deleteRekrutmen(id: string): Promise<void> {
  await api.delete(`/admin/rekrutmen/${id}`);
}

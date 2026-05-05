import { api } from '@/config/api/apiConfig';
import { TLowongan, TLowonganDetail, TLowonganFilters, TLowonganForm } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getLowongan(filters?: TLowonganFilters): Promise<PaginatedResponse<TLowongan>> {
  const res = await api.get('/admin/lowongan', { params: filters });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}

export async function getLowonganById(id: string): Promise<TLowonganDetail | null> {
  const res = await api.get(`/admin/lowongan/${id}`);
  return res.data.data ?? null;
}

export async function createLowongan(data: TLowonganForm): Promise<TLowongan> {
  const res = await api.post('/admin/lowongan', data);
  return res.data.data;
}

export async function updateLowongan(id: string, data: TLowonganForm): Promise<TLowongan> {
  const res = await api.put(`/admin/lowongan/${id}`, data);
  return res.data.data;
}

export async function deleteLowongan(id: string): Promise<void> {
  await api.delete(`/admin/lowongan/${id}`);
}

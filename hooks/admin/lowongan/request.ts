import { api } from '@/config/api/apiConfig';
import { TLowongan, TLowonganDetail, TLowonganFilters, TLowonganForm } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getLowongan(filters?: TLowonganFilters): Promise<PaginatedResponse<TLowongan>> {
  const res = await api.get('/admin/rekrutmen', { params: filters });
  return res.data;
}

export async function getLowonganById(id: string): Promise<TLowonganDetail | null> {
  const res = await api.get(`/admin/rekrutmen/${id}`);
  return res.data.data ?? null;
}

export async function createLowongan(data: TLowonganForm): Promise<TLowongan> {
  const res = await api.post('/admin/rekrutmen', data);
  return res.data.data;
}

export async function updateLowongan(id: string, data: TLowonganForm): Promise<TLowongan> {
  const res = await api.put(`/admin/rekrutmen/${id}`, data);
  return res.data.data;
}

export async function deleteLowongan(id: string): Promise<void> {
  await api.delete(`/admin/rekrutmen/${id}`);
}

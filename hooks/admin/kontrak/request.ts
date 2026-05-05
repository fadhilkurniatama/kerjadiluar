import { api } from '@/config/api/apiConfig';
import {
  TKontrak,
  TKontrakFilters,
  TKontrakForm,
  TKontrakStatus,
} from './type.d';
import { PaginatedResponse } from '@/types/common';


export async function getKontrak(filters?: TKontrakFilters): Promise<PaginatedResponse<TKontrak>> {
  const res = await api.get('/admin/kontrak', { params: filters });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}

export async function getKontrakById(id: string): Promise<TKontrak | null> {
  const res = await api.get(`/admin/kontrak/${id}`);
  return res.data.data ?? null;
}

export async function createKontrak(data: TKontrakForm): Promise<TKontrak> {
  const res = await api.post('/admin/kontrak', data);
  return res.data.data;
}

export async function updateKontrak(id: string, data: TKontrakForm): Promise<TKontrak> {
  const res = await api.put(`/admin/kontrak/${id}`, data);
  return res.data.data;
}

export async function deleteKontrak(id: string): Promise<void> {
  await api.delete(`/admin/kontrak/${id}`);
}

export async function updateKontrakStatus(id: string, status: TKontrakStatus): Promise<void> {
  await api.put(`/admin/kontrak/${id}`, { status });
}

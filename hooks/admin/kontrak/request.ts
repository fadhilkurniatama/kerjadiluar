import { api } from '@/config/api/apiConfig';
import {
  TKontrak,
  TKontrakFilters,
  TKontrakForm,
  TKontrakStatus,
} from './type.d';
import { PaginatedResponse } from '@/types/common';


export async function getKontrak(filters?: TKontrakFilters): Promise<PaginatedResponse<TKontrak>> {
  const res = await api.get('/kontrak', { params: filters });
  return res.data;
}

export async function getKontrakById(id: string): Promise<TKontrak | null> {
  const res = await api.get(`/kontrak/${id}`);
  return res.data.data ?? null;
}

export async function createKontrak(data: TKontrakForm): Promise<TKontrak> {
  const res = await api.post('/kontrak', data);
  return res.data.data;
}

export async function updateKontrak(id: string, data: TKontrakForm): Promise<TKontrak> {
  const res = await api.put(`/kontrak/${id}`, data);
  return res.data.data;
}

export async function deleteKontrak(id: string): Promise<void> {
  await api.delete(`/kontrak/${id}`);
}

export async function updateKontrakStatus(id: string, status: TKontrakStatus): Promise<void> {
  await api.put(`/kontrak/${id}`, { status });
}

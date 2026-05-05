import { api } from '@/config/api/apiConfig';
import { TWawancara, TWawancaraFilters, TWawancaraForm } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getWawancara(filters?: TWawancaraFilters): Promise<PaginatedResponse<TWawancara>> {
  const res = await api.get('/admin/wawancara', { params: filters });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}

export async function getWawancaraById(id: string): Promise<TWawancara | null> {
  const res = await api.get(`/admin/wawancara/${id}`);
  return res.data.data ?? null;
}

export async function createWawancara(data: TWawancaraForm): Promise<TWawancara> {
  const res = await api.post('/admin/wawancara', data);
  return res.data.data;
}

export async function updateWawancaraResult(id: string, result: 'passed' | 'failed', notes: string): Promise<void> {
  await api.put(`/admin/wawancara/${id}`, { result, notes });
}

export async function cancelWawancara(id: string, reason: string): Promise<void> {
  await api.put(`/admin/wawancara/${id}`, { status: 'cancelled', reason });
}

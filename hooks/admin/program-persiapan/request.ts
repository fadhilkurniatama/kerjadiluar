import { api } from '@/config/api/apiConfig';
import { TProgramPersiapan, TProgramFilters, TProgramForm } from './type.d';
import { PaginatedResponse } from '@/types/common';


export async function getProgram(filters?: TProgramFilters): Promise<PaginatedResponse<TProgramPersiapan>> {
  const res = await api.get('/admin/program-persiapan', { params: filters });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}

export async function getProgramById(id: string): Promise<TProgramPersiapan | null> {
  const res = await api.get(`/admin/program-persiapan/${id}`);
  return res.data.data ?? null;
}

export async function createProgram(data: TProgramForm): Promise<TProgramPersiapan> {
  const res = await api.post('/admin/program-persiapan', data);
  return res.data.data;
}

export async function updateProgram(id: string, data: TProgramForm): Promise<TProgramPersiapan> {
  const res = await api.put(`/admin/program-persiapan/${id}`, data);
  return res.data.data;
}

export async function deleteProgram(id: string): Promise<void> {
  await api.delete(`/admin/program-persiapan/${id}`);
}

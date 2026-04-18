import { api } from '@/config/api/apiConfig';
import { TProgramPersiapan, TProgramFilters, TProgramForm } from './type.d';
import { PaginatedResponse } from '@/types/common';


export async function getProgram(filters?: TProgramFilters): Promise<PaginatedResponse<TProgramPersiapan>> {
  const res = await api.get('/program-persiapan', { params: filters });
  return res.data;
}

export async function getProgramById(id: string): Promise<TProgramPersiapan | null> {
  const res = await api.get(`/program-persiapan/${id}`);
  return res.data.data ?? null;
}

export async function createProgram(data: TProgramForm): Promise<TProgramPersiapan> {
  const res = await api.post('/program-persiapan', data);
  return res.data.data;
}

export async function updateProgram(id: string, data: TProgramForm): Promise<TProgramPersiapan> {
  const res = await api.put(`/program-persiapan/${id}`, data);
  return res.data.data;
}

export async function deleteProgram(id: string): Promise<void> {
  await api.delete(`/program-persiapan/${id}`);
}

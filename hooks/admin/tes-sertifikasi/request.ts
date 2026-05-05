import { api } from '@/config/api/apiConfig';
import { TTes, TTesDetail, TTesFilters, TTesForm } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getTes(filters?: TTesFilters): Promise<PaginatedResponse<TTes>> {
  const res = await api.get('/admin/tes-sertifikasi', { params: filters });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}

export async function getTesById(id: string): Promise<TTesDetail | null> {
  const res = await api.get(`/admin/tes-sertifikasi/${id}`);
  return res.data.data ?? null;
}

export async function createTes(data: TTesForm): Promise<TTes> {
  const res = await api.post('/admin/tes-sertifikasi', data);
  return res.data.data;
}

export async function updateTes(id: string, data: TTesForm): Promise<TTes> {
  const res = await api.put(`/admin/tes-sertifikasi/${id}`, data);
  return res.data.data;
}

export async function deleteTes(id: string): Promise<void> {
  await api.delete(`/admin/tes-sertifikasi/${id}`);
}

export async function exportTesResults(tesId: string): Promise<void> {
  const res = await api.get(`/admin/tes-sertifikasi/${tesId}/export`, { responseType: 'blob' });
  const url = URL.createObjectURL(res.data);
  const link = document.createElement('a');
  link.href = url;
  link.download = `hasil-tes-${tesId}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

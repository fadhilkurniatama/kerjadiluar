import { api } from '@/config/api/apiConfig';
import { PaginatedResponse } from '@/types/common';
import { TLamaran, TLamaranDetail, TLamaranFilters, TLamaranUpdateStatus } from './type';

export async function getLamaran(filters?: TLamaranFilters): Promise<PaginatedResponse<TLamaran>> {
  const res = await api.get('/admin/lamaran', { params: filters });
  return res.data;
}

export async function getLamaranById(id: string): Promise<TLamaranDetail> {
  const res = await api.get(`/admin/lamaran/${id}`);
  return res.data.data;
}

export async function updateLamaranStatus(id: string, data: TLamaranUpdateStatus): Promise<TLamaran> {
  const res = await api.put(`/admin/lamaran/${id}`, data);
  return res.data.data;
}

export async function deleteLamaran(id: string): Promise<void> {
  await api.delete(`/admin/lamaran/${id}`);
}

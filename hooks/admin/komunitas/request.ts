import { api } from '@/config/api/apiConfig';
import { TKomunitas, TKomunitasForm, TPost, TKomunitasFilters, TPostFilters } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getKomunitas(filters?: TKomunitasFilters): Promise<PaginatedResponse<TKomunitas>> {
  const res = await api.get('/admin/komunitas', { params: filters });
  return res.data;
}

export async function createKomunitas(form: TKomunitasForm): Promise<TKomunitas> {
  const res = await api.post('/admin/komunitas', form);
  return res.data.data;
}

export async function updateKomunitas(id: string, form: TKomunitasForm): Promise<void> {
  await api.put(`/admin/komunitas/${id}`, form);
}

export async function deleteKomunitas(id: string): Promise<void> {
  await api.delete(`/admin/komunitas/${id}`);
}

export async function getPosts(filters?: TPostFilters): Promise<PaginatedResponse<TPost>> {
  const res = await api.get('/admin/komunitas/posts', { params: filters });
  return res.data;
}

export async function moderatePost(id: string, action: 'hide' | 'flag' | 'publish' | 'delete'): Promise<void> {
  await api.put(`/admin/komunitas/posts/${id}`, { action });
}

import { api } from '@/config/api/apiConfig';
import { TKomunitas, TKomunitasForm, TPost, TKomunitasFilters, TPostFilters } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getKomunitas(filters?: TKomunitasFilters): Promise<PaginatedResponse<TKomunitas>> {
  const res = await api.get('/admin/komunitas', { params: filters });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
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
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}

export async function moderatePost(id: string, action: 'hide' | 'flag' | 'publish' | 'delete'): Promise<void> {
  await api.put(`/admin/komunitas/posts/${id}`, { action });
}

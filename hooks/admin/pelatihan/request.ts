import { api } from '@/config/api/apiConfig';
import {
  TPelatihan,
  TPelatihanFilters,
  TPelatihanDetail,
  TPelatihanForm,
  TPelatihanProgress,
} from './type.d';
import { PaginatedResponse } from '@/types/common';


export async function getPelatihan(filters?: TPelatihanFilters): Promise<PaginatedResponse<TPelatihan>> {
  const res = await api.get('/admin/pelatihan', { params: filters });
  const { data, meta } = res.data;
  return {
    data: data ?? [],
    total: meta?.total ?? 0,
    page: meta?.page ?? 1,
    limit: meta?.limit ?? 20,
    totalPages: meta?.totalPages ?? 1,
  };
}

export async function getPelatihanById(id: string): Promise<TPelatihanDetail | null> {
  const res = await api.get(`/admin/pelatihan/${id}`);
  return res.data.data ?? null;
}

export async function createPelatihan(data: TPelatihanForm): Promise<TPelatihan> {
  const res = await api.post('/admin/pelatihan', data);
  return res.data.data;
}

export async function updatePelatihan(id: string, data: TPelatihanForm): Promise<TPelatihan> {
  const res = await api.put(`/admin/pelatihan/${id}`, data);
  return res.data.data;
}

export async function deletePelatihan(id: string): Promise<void> {
  await api.delete(`/admin/pelatihan/${id}`);
}

export async function getPelatihanProgress(pelatihanId: string): Promise<TPelatihanProgress[]> {
  const res = await api.get(`/admin/pelatihan/${pelatihanId}/progress`);
  return res.data.data;
}

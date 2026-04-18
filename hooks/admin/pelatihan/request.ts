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
  const res = await api.get('/pelatihan', { params: filters });
  return res.data;
}

export async function getPelatihanById(id: string): Promise<TPelatihanDetail | null> {
  const res = await api.get(`/pelatihan/${id}`);
  return res.data.data ?? null;
}

export async function createPelatihan(data: TPelatihanForm): Promise<TPelatihan> {
  const res = await api.post('/pelatihan', data);
  return res.data.data;
}

export async function updatePelatihan(id: string, data: TPelatihanForm): Promise<TPelatihan> {
  const res = await api.put(`/pelatihan/${id}`, data);
  return res.data.data;
}

export async function deletePelatihan(id: string): Promise<void> {
  await api.delete(`/pelatihan/${id}`);
}

export async function getPelatihanProgress(pelatihanId: string): Promise<TPelatihanProgress[]> {
  const res = await api.get(`/pelatihan/${pelatihanId}/progress`);
  return res.data.data;
}

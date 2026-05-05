import { api } from '@/config/api/apiConfig';
import {
  TPembekalan,
  TPembekalanDetail,
  TPembekalanForm,
  TPembekalanProgress,
} from './type.d';


export async function getPembekalan(): Promise<TPembekalan[]> {
  const res = await api.get('/admin/pembekalan');
  return res.data.data;
}

export async function getPembekalanById(id: string): Promise<TPembekalanDetail | null> {
  const res = await api.get(`/admin/pembekalan/${id}`);
  return res.data.data ?? null;
}

export async function createPembekalan(data: TPembekalanForm): Promise<TPembekalan> {
  const res = await api.post('/admin/pembekalan', data);
  return res.data.data;
}

export async function updatePembekalan(id: string, data: TPembekalanForm): Promise<TPembekalan> {
  const res = await api.put(`/admin/pembekalan/${id}`, data);
  return res.data.data;
}

export async function deletePembekalan(id: string): Promise<void> {
  await api.delete(`/admin/pembekalan/${id}`);
}

export async function getPembekalanProgress(pembekalanId: string): Promise<TPembekalanProgress[]> {
  const res = await api.get(`/admin/pembekalan/${pembekalanId}/progress`);
  return res.data.data;
}

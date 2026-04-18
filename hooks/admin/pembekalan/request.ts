import { api } from '@/config/api/apiConfig';
import {
  TPembekalan,
  TPembekalanDetail,
  TPembekalanForm,
  TPembekalanProgress,
} from './type.d';


export async function getPembekalan(): Promise<TPembekalan[]> {
  const res = await api.get('/pembekalan');
  return res.data.data;
}

export async function getPembekalanById(id: string): Promise<TPembekalanDetail | null> {
  const res = await api.get(`/pembekalan/${id}`);
  return res.data.data ?? null;
}

export async function createPembekalan(data: TPembekalanForm): Promise<TPembekalan> {
  const res = await api.post('/pembekalan', data);
  return res.data.data;
}

export async function updatePembekalan(id: string, data: TPembekalanForm): Promise<TPembekalan> {
  const res = await api.put(`/pembekalan/${id}`, data);
  return res.data.data;
}

export async function deletePembekalan(id: string): Promise<void> {
  await api.delete(`/pembekalan/${id}`);
}

export async function getPembekalanProgress(pembekalanId: string): Promise<TPembekalanProgress[]> {
  const res = await api.get(`/pembekalan/${pembekalanId}/progress`);
  return res.data.data;
}

import { api } from '@/config/api/apiConfig';
import { TModulPembekalan, TChecklistItem } from './type.d';

export async function getModulPembekalan(): Promise<TModulPembekalan[]> {
  const res = await api.get('/pembekalan');
  return res.data.data;
}

export async function getChecklist(): Promise<TChecklistItem[]> {
  const res = await api.get('/pembekalan');
  return res.data.data?.checklist ?? [];
}

export async function updateProgress(modulId: string): Promise<void> {
  await api.post('/pembekalan/progress', { modulId });
}

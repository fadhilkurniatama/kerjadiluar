import { api } from '@/config/api/apiConfig';
import { TCvFile, TPortofolio, TPortofolioForm } from './type.d';

export async function getCv(): Promise<TCvFile | null> {
  const res = await api.get('/cv');
  return res.data.data ?? null;
}

export async function getPortofolio(): Promise<TPortofolio[]> {
  const res = await api.get('/cv/portofolio');
  return res.data.data;
}

export async function addPortofolio(form: TPortofolioForm): Promise<TPortofolio> {
  const res = await api.post('/cv/portofolio', form);
  return res.data.data;
}

export async function deletePortofolio(id: string): Promise<void> {
  await api.delete(`/cv/portofolio/${id}`);
}

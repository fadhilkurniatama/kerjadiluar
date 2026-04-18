import { api } from '@/config/api/apiConfig';
import { TCaraKerjaStep, TCaraKerjaForm, TSolusiItem, TSolusiForm, TFaq, TFaqForm } from './type.d';

export async function getCaraKerja(): Promise<TCaraKerjaStep[]> {
  const res = await api.get('/admin/konten/cara-kerja');
  return res.data.data;
}

export async function createCaraKerja(form: TCaraKerjaForm): Promise<TCaraKerjaStep> {
  const res = await api.post('/admin/konten/cara-kerja', form);
  return res.data.data;
}

export async function updateCaraKerja(id: string, form: Partial<TCaraKerjaForm>): Promise<TCaraKerjaStep> {
  const res = await api.put(`/admin/konten/cara-kerja/${id}`, form);
  return res.data.data;
}

export async function deleteCaraKerja(id: string): Promise<void> {
  await api.delete(`/admin/konten/cara-kerja/${id}`);
}

export async function getSolusi(): Promise<TSolusiItem[]> {
  const res = await api.get('/admin/konten/solusi');
  return res.data.data;
}

export async function createSolusi(form: TSolusiForm): Promise<TSolusiItem> {
  const res = await api.post('/admin/konten/solusi', form);
  return res.data.data;
}

export async function updateSolusi(id: string, form: Partial<TSolusiForm>): Promise<TSolusiItem> {
  const res = await api.put(`/admin/konten/solusi/${id}`, form);
  return res.data.data;
}

export async function deleteSolusi(id: string): Promise<void> {
  await api.delete(`/admin/konten/solusi/${id}`);
}

export async function getFaqs(): Promise<TFaq[]> {
  const res = await api.get('/admin/konten/faq');
  return res.data.data;
}

export async function createFaq(form: TFaqForm): Promise<TFaq> {
  const res = await api.post('/admin/konten/faq', form);
  return res.data.data;
}

export async function updateFaq(id: string, form: Partial<TFaqForm>): Promise<TFaq> {
  const res = await api.put(`/admin/konten/faq/${id}`, form);
  return res.data.data;
}

export async function deleteFaq(id: string): Promise<void> {
  await api.delete(`/admin/konten/faq/${id}`);
}

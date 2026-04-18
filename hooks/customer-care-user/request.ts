import { api } from '@/config/api/apiConfig';
import { TTiketUser, TTiketForm, TFaqItem } from './type.d';

export async function getTikets(): Promise<TTiketUser[]> {
  const res = await api.get('/tiket');
  return res.data.data;
}

export async function createTiket(form: TTiketForm): Promise<TTiketUser> {
  const res = await api.post('/tiket', form);
  return res.data.data;
}

export async function getFaqs(): Promise<TFaqItem[]> {
  const res = await api.get('/admin/konten/faq');
  return res.data.data;
}

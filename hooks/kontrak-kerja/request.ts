import { api } from '@/config/api/apiConfig';
import { TKontrakKerja } from './type.d';

export async function getKontrakKerja(): Promise<TKontrakKerja> {
  const res = await api.get('/kontrak', { params: { tipe: 'kerja' } });
  return res.data.data?.[0] ?? null;
}

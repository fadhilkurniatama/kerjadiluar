import { api } from '@/config/api/apiConfig';
import { TKontrakProgram } from './type.d';

export async function getKontrakProgram(): Promise<TKontrakProgram> {
  const res = await api.get('/kontrak', { params: { tipe: 'program' } });
  return res.data.data?.[0] ?? null;
}

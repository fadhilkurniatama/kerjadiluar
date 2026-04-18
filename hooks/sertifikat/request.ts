import { api } from '@/config/api/apiConfig';
import { TSertifikat, TSertifikatTipe } from './type.d';

export async function getSertifikat(tipe?: TSertifikatTipe): Promise<TSertifikat[]> {
  const params = tipe ? { tipe } : {};
  const res = await api.get('/sertifikat', { params });
  return res.data.data;
}

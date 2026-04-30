import { api } from '../../config/api/apiConfig';
import { TPelatihanResponse } from './type';

export const getPelatihanList = async (): Promise<TPelatihanResponse> => {
  const { data } = await api.get('/pelatihan');
  return data;
};

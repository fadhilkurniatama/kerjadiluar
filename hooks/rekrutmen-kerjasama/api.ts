import { api } from '../../config/api/apiConfig';
import { TRekrutmenKerjasamaResponse } from './type';

export const getRekrutmenKerjasamaList = async (): Promise<TRekrutmenKerjasamaResponse> => {
  const { data } = await api.get('/rekrutmen-kerjasama');
  return data;
};

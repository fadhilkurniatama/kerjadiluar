import { api } from '../../config/api/apiConfig';
import { TPilihanPaketResponse } from './type';

export const getPilihanPaketList = async (): Promise<TPilihanPaketResponse> => {
  const { data } = await api.get('/paket');
  return data;
};

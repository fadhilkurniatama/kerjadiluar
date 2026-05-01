import { api } from '../../config/api/apiConfig';
import { TPaketAsuransiResponse } from './type';

export const getPaketAsuransiList = async (): Promise<TPaketAsuransiResponse> => {
  const { data } = await api.get('/asuransi');
  return data;
};

export const getPerjalananList = async () => {
  const { data } = await api.get('/perjalanan');
  return data;
};

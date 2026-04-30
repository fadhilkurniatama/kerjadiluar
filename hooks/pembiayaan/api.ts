import { api } from '../../config/api/apiConfig';

export const fetchPembiayaanSchemes = async () => {
  const { data } = await api.get('/pembiayaan');
  return data.data ?? [];
};

export const submitPembiayaanApplication = async (body: Record<string, unknown>) => {
  const { data } = await api.post('/pembiayaan', body);
  return data;
};

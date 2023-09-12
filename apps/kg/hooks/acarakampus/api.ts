import { api } from '../../config/api/apiConfig';
import { TEventResponse } from '../../types/acarakampus';

export const eventGetRequest = async (): Promise<TEventResponse> => {
  const { data } = await api.get('/event');
  return data;
};

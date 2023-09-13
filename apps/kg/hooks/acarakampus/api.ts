import { api } from '../../config/api/apiConfig';
import { TEventResponse } from '../../types/acarakampus';

export const eventGetRequest = async (
  page: string
): Promise<TEventResponse> => {
  const { data } = await api.get(`/event?page=${page}&limit=5`);
  return data;
};

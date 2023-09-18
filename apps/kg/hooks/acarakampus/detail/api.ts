import { api } from 'apps/kg/config';
import { TEventResponse } from 'apps/kg/types/acarakampus';

export const eventGetByIdRequest = async (
  id: string | number
): Promise<TEventResponse> => {
  const { data } = await api.get(`/event/${id}`);
  return data;
};

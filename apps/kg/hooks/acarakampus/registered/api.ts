import { api } from 'apps/kg/config';
import { TEventResponse } from 'apps/kg/types/acarakampus';

export const eventRegisteredGetRequest = async (): Promise<TEventResponse> => {
  const { data } = await api.get('/student-event/registered');
  return data;
};

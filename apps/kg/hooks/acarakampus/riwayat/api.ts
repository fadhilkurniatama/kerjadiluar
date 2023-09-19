import { api } from 'apps/kg/config';
import { TEventResponse } from 'apps/kg/types/acarakampus';

export const eventHistoryGetRequest = async (): Promise<TEventResponse> => {
  const { data } = await api.get('/student-event/history');
  return data;
};

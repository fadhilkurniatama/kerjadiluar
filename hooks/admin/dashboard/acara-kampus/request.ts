import { TEventResponse } from '@/types/admin/leaderboard.d';
import { api } from '@/config/api/apiConfig';

export const eventGetRequest = async (): Promise<TEventResponse> => {
    const { data } = await api.get('v1/event');
    return data;
  };
import { TLeaderboardResponse } from '@/types/admin/leaderboard.d';
import { api } from '@/config/api/apiConfig';

export const leaderboardGetRequest =
  async (): Promise<TLeaderboardResponse> => {
    const { data } = await api.get('v1/leaderboard');
    return data;
  };

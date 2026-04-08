import { TLeaderboardResponse } from '@/types/admin/leaderboard.d';

// Stub — leaderboard is a KampusGratis remnant, not used in Kerjadiluar
export const leaderboardGetRequest = async (): Promise<TLeaderboardResponse> => {
  return { data: [] } as unknown as TLeaderboardResponse;
};

import { LEADERBOARD, LEADERBOARD_FACULTY } from '@kampus-gratis/utils';
import { TFacultyResponse } from '../../types/study-plan';
import { TLeaderboardResponse } from '../../types';
import { api } from '../../config/api/apiConfig';

export const leaderboardGetRequest =
  async (): Promise<TLeaderboardResponse> => {
    const { data } = await api.get(`${LEADERBOARD}`);
    return data;
  };

export const leaderboardGetFaculty = async (
  id: string
): Promise<TFacultyResponse> => {
  const { data } = await api.get(`${LEADERBOARD_FACULTY}}`);
  return data;
};

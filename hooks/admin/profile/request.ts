import { api } from '@/config/api/apiConfig';
import { TUserDetailResponse } from '@/types/admin/profile.d';

export const profileRequest = async (): Promise<TUserDetailResponse> => {
  const { data } = await api.get('/v1/user/profile/me');
  return data;
};

import { TUserDataById } from '../../../types';
import { api } from '../../../config/apiConfig';

export const userRequestById = async (
  id: string | number
): Promise<TUserDataById> => {
  const { data } = await api.get(`v1/user/profile/${id}`);

  return data;
};

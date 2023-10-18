import { TUserDataResponse } from '../../types';
import { api } from '../../config/apiConfig';

export const userRequest = async (): Promise<TUserDataResponse> => {
  const { data } = await api.get(`v1/user/profile`);

  return data;
};

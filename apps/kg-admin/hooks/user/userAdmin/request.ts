import { TUserAdminData, TUserAdminDataResponse } from '../../../types';
import { api } from '../../../config/apiConfig';

export const userAdminRequest = async (): Promise<TUserAdminDataResponse> => {
  const { data } = await api.get(`v1/admin`);

  return data;
};

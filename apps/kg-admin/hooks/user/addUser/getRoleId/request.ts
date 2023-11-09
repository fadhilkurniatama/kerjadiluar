import { TGetRolesId } from './type';
import { api } from '../../../../config/apiConfig';

export const getAllRole = async (): Promise<TGetRolesId> => {
  const { data } = await api.get(`v1/admin/users?page=1&limit=1000`);

  return data;
};

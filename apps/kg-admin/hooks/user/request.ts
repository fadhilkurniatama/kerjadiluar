import { TUserDataResponse } from '../../types';
import { api } from '../../config/apiConfig';

export const userRequest = async (
  page: number,
  limit: number,
  search: string
): Promise<TUserDataResponse> => {
  const { data } = await api.get(
    `v1/admin/users?page=${page}&limit=${limit}&search=${
      search ? search : 'STUDENT'
    }`
  );

  return data;
};

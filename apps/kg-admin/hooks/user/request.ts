import { TUserDataResponse } from '../../types';
import { api } from '../../config/apiConfig';

export const userRequest = async (): Promise<TUserDataResponse> => {
  const { data } = await api.get(`v1/admin/users`);
  console.log(data);
  
  return data;
};

export const userAllRequest = async (): Promise<TUserDataResponse> => {
  const { data } = await api.get(`v1/admin/users?limit=1000`);
  console.log(data);
  
  return data;
};

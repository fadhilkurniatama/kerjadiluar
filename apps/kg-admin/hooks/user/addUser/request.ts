import { serialize } from 'object-to-formdata';
import { api } from '../../../config/apiConfig';
import { TAddUserPaylod } from './type';

export const addUserRequest = async (
  payload: TAddUserPaylod | unknown
): Promise<TAddUserPaylod> => {
  const { data } = await api({
    method: 'post',
    url: 'v1/admin/users/create',
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    data: serialize(payload),
  });
  return data;
};

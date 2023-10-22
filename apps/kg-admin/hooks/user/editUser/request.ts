import { serialize } from 'object-to-formdata';
import { api } from '../../../config/apiConfig';
import { TEditUserPayload } from './type';

export const editUserRequest = async (
  payload: TEditUserPayload | unknown
): Promise<TEditUserPayload> => {
  const { data } = await api({
    method: 'put',
    url: 'v1/profile/edit',
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    data: serialize(payload),
  });
  return data;
};

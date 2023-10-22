import { EVENT } from '@kampus-gratis/utils';
import { api } from '../../../config';
import { TEventResponse } from '../../../types/acarakampus';

export const eventGetByIdRequest = async (
  id: string | string[]
): Promise<TEventResponse> => {
  const { data } = await api.get(`${EVENT}/${id}`);
  return data;
};

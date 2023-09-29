import { JOB } from '@kampus-gratis/utils';
import { api } from '../../../config';
import {
  TPenyaluranKerjaData,
  TPenyaluranKerjaResponse,
} from '../../..//types/penyalurankerja';

export const jobGetByIdRequest = async (
  id: string | number
): Promise<TPenyaluranKerjaResponse> => {
  const { data } = await api.get(`${JOB}/${id}`);
  return data;
};

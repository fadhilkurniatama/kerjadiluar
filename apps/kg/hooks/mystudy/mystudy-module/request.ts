import { STUDI_KU_USER } from '@kampus-gratis/utils';
import { api } from '../../../config/api/apiConfig';
import { TMyStudyResponse } from "../../../types/mystudy-module";

export const mystudyGetRequest = async (): Promise<TMyStudyResponse> => {
  const { data } = await api.get(STUDI_KU_USER);
  return data;
};

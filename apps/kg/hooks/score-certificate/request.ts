import {
  TCertificateResponse,
  TScoreResponse,
} from '../../types/score-sertificate';
import { api } from '../../config/api/apiConfig';
import { CERTIFICATE, GRADE_REPORTS } from '@kampus-gratis/utils';

export const certificateGetRequest =
  async (): Promise<TCertificateResponse> => {
    const { data } = await api.get(CERTIFICATE);
    return data;
  };

export const scoreGetRequest = async (): Promise<TScoreResponse> => {
  const { data } = await api.get(GRADE_REPORTS);
  return data;
};

import { TCertificateResponse, TScoreResponse } from '../../types/score-sertificate';
import { api } from '../../config/api/apiConfig';

export const certificateGetRequest = async (): Promise<TCertificateResponse> => {
  const { data } = await api.get(`/certificate`);
  return data;
};

export const scoreGetRequest = async (): Promise<TScoreResponse> => {
  const { data } = await api.get(`/grade/reports`);
  return data;
};
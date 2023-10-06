import { STUDI_KU_MODULE, STUDI_KU_MODULE_SESSION } from "@kampus-gratis/utils";
import { api } from '../../../config/api/apiConfig';
import { TModuleContentResponse, TModuleResponse, TModuleResumePayload, TModuleResumeResponse, TWatchedVideoProgressReponse } from "../../../types/module-content";

export const moduleGetRequest = async (id: string | number): Promise<TModuleResponse> => {
  const { data } = await api.get(`${STUDI_KU_MODULE_SESSION}/${id}`);
  return data;
};

export const moduleContentGetRequest = async (
  id: string | number,
): Promise<TModuleContentResponse> => {
  const { data } = await api.get(`${STUDI_KU_MODULE}/${id}`);
  return data;
};

export const watchedVideoProgressRequest = async (
  id: string,
): Promise<TWatchedVideoProgressReponse> => {
  const { data } = await api.post(`/v1/watched-video-progress/video/${id}/taken`);
  return data;
};

export const moduleResumeSubmitRequest = async (
  payload: TModuleResumePayload,
): Promise<TModuleResumeResponse> => {
  const { data } = await api.post(
    `${STUDI_KU_MODULE}/${payload.id}/resume`,
    JSON.stringify(payload.req),
  );
  return data;
};



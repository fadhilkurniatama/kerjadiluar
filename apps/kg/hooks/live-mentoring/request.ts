import { TLiveMentoringResponse,TDetailLiveResponse } from "../../types/livementoring";
import { newApi } from '../../config/api/apiConfig';

export const liveMentoringGetRequest = async (
    idSession: string
): Promise<TLiveMentoringResponse> => {
  const { data } = await newApi.get(`/v1/my-study/sessions/${idSession}/mentorings`);
  return data;
};

export const detailLiveMentoringGetRequest = async (
    idSession: string,
    idMentoring: string
): Promise<TDetailLiveResponse> => {
  const { data } = await newApi.get(`/v1/my-study/sessions/${idSession}/mentorings/${idMentoring}`);
  return data;
};


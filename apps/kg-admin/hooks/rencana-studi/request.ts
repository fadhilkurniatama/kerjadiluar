import { api } from "apps/kg-admin/config/apiConfig";
import { TFacultyResponse, TMajorResponse, TSubjectResponse } from "apps/kg-admin/types/rencatastudi";


export const getFacultyRequest = async (): Promise<TFacultyResponse> => {
  const { data } = await api.get(`v1/faculty`);
  return data;
};

export const postFacultyRequest = async (): Promise<TFacultyResponse> => {
  const { data } = await api.post(`v1/faculty`);
  return data;
};

export const getMajorRequest = async (): Promise<TMajorResponse> => {
    const { data } = await api.get(`v1/major`);
    return data;
  };

  export const getSubjectRequest = async (): Promise<TSubjectResponse> => {
    const { data } = await api.get(`v1/subject`);
    return data;
  };
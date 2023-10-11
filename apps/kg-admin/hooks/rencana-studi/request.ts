import { api } from "../../config/apiConfig";
import { TAddFacultyPayload, TFacultyDetailResponse, TFacultyResponse, TMajorResponse, TSubjectResponse, TUpdateFacultyPayload } from "../../types/rencatastudi";


export const getFacultyRequest = async (): Promise<TFacultyResponse> => {
  const { data } = await api.get(`v1/faculty`);
  return data;
};

export const postFacultyRequest = async (
  payload: TAddFacultyPayload
): Promise<TFacultyDetailResponse> => {
  const { data } = await api({
    method: "post",
    url: "v1/faculty",
    headers: {
      "Content-Type": "multipart/form-data",
    },
    data: payload,
  })
  return data;
};

export const putFacultyRequest = async (
  id: string,
  payload: TUpdateFacultyPayload
): Promise<TFacultyDetailResponse> => {
  const { data } = await api({
    method: "put",
    url: `v1/faculty/${id}`,
    headers: {
      "Content-Type": "multipart/form-data",
    },
    data: payload,
  })
  console.log(data);
  
  return data;
};

export const deleteFacultyRequest = async (
  faculty_id: string
): Promise<TFacultyResponse> => {
  const { data } = await api({
    method: "delete",
    url: `v1/faculty/${faculty_id}`,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  })
  return data;
};

//  export const postFacultyRequest = async (payload: TAddFacultyPayload): Promise<TFacultyResponse> => {
//     const {data} 
//  }

export const getMajorRequest = async (): Promise<TMajorResponse> => {
    const { data } = await api.get(`v1/major`);
    return data;
  };

  export const getSubjectRequest = async (): Promise<TSubjectResponse> => {
    const { data } = await api.get(`v1/subject`);
    return data;
  };

  
import { api } from '../../config/api/apiConfig';
import { TFacultyResponse, TMajorResponse } from '../../types/study-plan';

export const facultyRequest = async (): Promise<TFacultyResponse> => {
  const { data } = await api.get('/faculty');
  return data;
};

export const majorGetByIdRequest = async (
  id: string | number
): Promise<TMajorResponse> => {
  const { data } = await api.get(`/major/${id}`);
  return data;
};

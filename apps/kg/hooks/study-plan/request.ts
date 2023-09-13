import { STUDENT_SUBJECT_MAJOR_CONTRACTS } from '@kampus-gratis/utils';
import { api } from '../../config/api/apiConfig';
import {
  TFacultyResponse,
  TMajorEnrollParams,
  TMajorEnrollResponse,
  TMajorResponse,
  TStudentSubjectContractResponse,
} from '../../types/study-plan';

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

export const majorContractRequest = async (
  id: string
): Promise<TStudentSubjectContractResponse> => {
  const { data } = await api.get(
    `${STUDENT_SUBJECT_MAJOR_CONTRACTS}/${id}/contracts`
  );

  return data;
};

export const majorEnrollRequest = async (
  id: TMajorEnrollParams
): Promise<TMajorEnrollResponse> => {
  const { data } = await api.post(
    `${STUDENT_SUBJECT_MAJOR_CONTRACTS}/${id}/contracts`
  );

  return data;
};

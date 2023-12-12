import { api } from '../../../../config';
import { TQuizTeacherAssessmentResponse } from '../type';
export type TAnswer = {
  question_id: string;
  answer: string;
};

const teacherAssesnentQuizRequest = async (
  subjectId: string | string[],
  sessionId: string | string[],
  payload: TAnswer[]
): Promise<TQuizTeacherAssessmentResponse> => {
  const { data } = await api.post(
    `/api/v1/my-study/subjects/${subjectId}/sessions/${sessionId}/teacher-assessment/submit`,
    payload
  );
  return data;
};

export default teacherAssesnentQuizRequest;

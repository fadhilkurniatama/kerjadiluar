import { api } from '../../../config';

export const teacherAssesnentQuizRequest = async (
  subjectId: string | string[],
  sessionId: string | string[]
): Promise<any> => {
  const { data } = await api.get(
    `v1/my-study/subjects/${subjectId}/sessions/${sessionId}/teacher-assessment`
  );
  return data;
};

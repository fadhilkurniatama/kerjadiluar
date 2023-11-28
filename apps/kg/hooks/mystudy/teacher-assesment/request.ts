import { api } from '../../../config';

export const teacherAssesnentQuizRequest = async (
  subjectName: string | string[],
  subjectId: string | string[]
): Promise<any> => {
  const { data } = await api.get(
    `v1/my-study/subjects/${subjectName}/sessions/${subjectId}/teacher-assessment`
  );
  return data;
};

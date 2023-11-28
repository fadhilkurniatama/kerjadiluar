import { UseQueryResult, useQuery } from '@tanstack/react-query';

import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { teacherAssesnentQuizRequest } from './request';

export const useGetQuizTeacherAssessment = (
  subjectName: string | string[],
  subjectId: string | string[]
): UseQueryResult<any, TMetaErrorResponse> =>
  useQuery({
    queryKey: ['subject-details-get'],
    queryFn: async () =>
      await teacherAssesnentQuizRequest(subjectName, subjectId),
  });

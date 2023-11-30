import { UseQueryResult, useQuery } from '@tanstack/react-query';

import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { teacherAssesnentQuizRequest } from './request';

export const useGetQuizTeacherAssessment = (
  subjectId: string | string[],
  sessionId: string | string[]
): UseQueryResult<any, TMetaErrorResponse> =>
  useQuery({
    queryKey: ['subject-details-get'],
    queryFn: async () =>
      await teacherAssesnentQuizRequest(subjectId, sessionId),
  });

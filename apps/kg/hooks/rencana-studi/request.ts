import { api } from '../../config/api';
import {
  TRencanaStudiResponse,
  TStudyPlanFilter,
} from '../../types/rencana-studi';

export const getSubject = async (
  major_id?: string,
  semester?: string,
  credit?: string,
  level?: string,
  search?: string
): Promise<TRencanaStudiResponse> => {
  const { data } = await api({
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    params: {
      major_id,
      semester,
      credit,
      level,
      search,
    },
    url: '/v1/study-plan/subjects',
  });
  return data;
};

export const getStudyPlanFilter = async (): Promise<TStudyPlanFilter> => {
  const { data } = await api({
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },

    url: '/v1/study-plan/filter',
  });
  return data;
};

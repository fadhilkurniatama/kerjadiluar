import { api } from '../../config/api';
import {
  TRencanaStudiResponse,
  TStudyPlanFilter,
} from '../../types/rencana-studi';

export const getSubject = async (): //     major_id: string,
//   order: string,
//   title: string,
//   page: string,
//   session_id?: string
Promise<TRencanaStudiResponse> => {
  const { data } = await api({
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    // params: {
    //   limit,
    //   order,
    //   title,
    //   page,
    //   session_id,
    // },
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

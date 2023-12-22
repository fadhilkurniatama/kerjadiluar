import { api } from '../../../config/api';
import { TDiscussionResponse } from '../../../types/mystudy-discussions';

export const getStudikuDisscussionRequest = async (
  subject_id: string,
  session_id: string
): // limit: string,
// order: string,
// title: string,
// page: string,
// session_id?: string
Promise<TDiscussionResponse> => {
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
    url: `/v2/my-study/subjects/${subject_id}/sessions/${session_id}/discussions`,
  });
  return data;
};

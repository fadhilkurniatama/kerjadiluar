import { TCreateArticlePayload } from './type';
import { api } from '../../../config/apiConfig';
export const CreateArticle = async (
  payload: TCreateArticlePayload
): Promise<TCreateArticlePayload> => {
  const { data } = await api({
    method: 'post',
    url: 'v1/article/create',
    data: payload,
  });
  return data;
};

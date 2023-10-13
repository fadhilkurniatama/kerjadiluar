import { UseMutationResult, useMutation } from '@tanstack/react-query';
import { TArticleResponse, TCreateArticlePayload } from './type';
import { CreateArticle } from './request';

export const useCreateDiscussion = (): UseMutationResult<
  TCreateArticlePayload,
  TArticleResponse,
  //   TMetaErrorResponse,
  unknown
> => {
  return useMutation({
    mutationKey: ['create-article'],
    mutationFn: async (payload) => await CreateArticle(payload),
  });
};

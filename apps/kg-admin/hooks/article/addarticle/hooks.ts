import { UseMutationResult, useMutation } from '@tanstack/react-query';
import { TArticleResponse, TCreateArticlePayload } from './type';
import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { CreateArticle } from './request';

// export const useCreateDiscussion = (): UseMutationResult<
//   TArticleResponse,
//   TMetaErrorResponse,
//   TCreateArticlePayload,
//   unknown
// > => {
//   return useMutation({
//     mutationKey: ['create-article'],
//     mutationFn: async (payload) => await CreateArticle(payload),
//   });
// };

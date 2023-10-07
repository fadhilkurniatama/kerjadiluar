import { UseMutationResult, useMutation } from '@tanstack/react-query';
import { TEditUserPayload } from './type';
import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { editUserRequest } from './request';

export const useEditUser = (): UseMutationResult<
  TEditUserPayload,
  TMetaErrorResponse,
  unknown
> => {
  return useMutation({
    mutationKey: ['edit-user'],
    mutationFn: async (payload) => await editUserRequest(payload),
  });
};

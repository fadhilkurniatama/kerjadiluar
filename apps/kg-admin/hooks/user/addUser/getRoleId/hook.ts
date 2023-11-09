import { UseMutationResult, useMutation } from '@tanstack/react-query';
import { TGetRolesId } from './type';
import { getAllRole } from './request';

export const useAddUser = (): UseMutationResult<TGetRolesId> => {
  return useMutation({
    mutationKey: ['role-user'],
    mutationFn: async () => await getAllRole(),
  });
};

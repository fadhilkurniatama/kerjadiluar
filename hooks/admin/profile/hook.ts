'use client';

import {
  UseQueryResult,
  useQuery,
} from '@tanstack/react-query';
import { useSession } from 'next-auth/react';
import { TMetaErrorResponse } from '@/utils';
import { TUserDetailResponse } from '@/types/admin/profile.d';
import { profileRequest } from './request';

export const useProfile = (): UseQueryResult<
  TUserDetailResponse,
  TMetaErrorResponse
> => {
  const { data: session } = useSession();
  const sessionUser = session?.user as any;
  return useQuery({
    enabled: !!session,
    queryKey: ['get-user-me', sessionUser?.id],
    queryFn: async () => await profileRequest({
      id: sessionUser?.id,
      name: sessionUser?.name,
      email: sessionUser?.email,
      role: sessionUser?.role,
    }),
  });
};

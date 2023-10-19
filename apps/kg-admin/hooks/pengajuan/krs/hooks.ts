import { UseMutationResult, useMutation } from '@tanstack/react-query';
import { TMetaErrorResponse } from '../../../../../libs/utils/src/types';
import {
  TAccRejectPayload,
  TPengajuanKrsResponse,
} from 'types/pengajuan/krs/types';
import { AcceptKrsRequest, RejectKrsRequest } from './request';

export const useAccKrs = (): UseMutationResult<
  TPengajuanKrsResponse,
  TMetaErrorResponse,
  TAccRejectPayload
> => {
  return useMutation({
    mutationKey: ['acc-krs'],
    mutationFn: async (payload) => await AcceptKrsRequest(payload),
  });
};

export const useRejectKrs = (): UseMutationResult<
  TPengajuanKrsResponse,
  TMetaErrorResponse,
  TAccRejectPayload
> => {
  return useMutation({
    mutationKey: ['reject-krs'],
    mutationFn: async (payload) => await RejectKrsRequest(payload),
  });
};

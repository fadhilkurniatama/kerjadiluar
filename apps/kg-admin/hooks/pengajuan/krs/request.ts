import { api } from 'config/apiConfig';
import {
  TAccRejectPayload,
  TPengajuanKrsResponse,
} from '../../../types/pengajuan/krs/types';

export const AcceptKrsRequest = async (
  payload: TAccRejectPayload
): Promise<TPengajuanKrsResponse> => {
  const { data } = await api({
    method: 'put',
    url: `/admin/acc-krs-subject`,
    headers: {
      'Content-Type': 'application/json',
    },
    data: payload,
  });
  return data;
};

export const RejectKrsRequest = async (
  payload: TAccRejectPayload
): Promise<TPengajuanKrsResponse> => {
  const { data } = await api({
    method: 'put',
    url: `/admin/reject-krs-subject`,
    headers: {
      'Content-Type': 'application/json',
    },
    data: payload,
  });
  return data;
};

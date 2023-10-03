import { TMetaErrorResponse } from '@kampus-gratis/utils';
import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { TPenyaluranKerjaDataById } from '../../../types/penyalurankerja';
import { jobGetByIdRequest } from './api';
import { useRecoilState } from 'recoil';
import { PopupAjukanLamaran } from './atom';

type TReturnPopupJob = {
  setPopupStatus: (val: boolean) => void;
  getPopupStatus: boolean;
};

export const useGetJobById = (
  id: number | string
): UseQueryResult<TPenyaluranKerjaDataById, TMetaErrorResponse> =>
  useQuery({
    queryKey: ['job-get-by-id', id],
    queryFn: async () => await jobGetByIdRequest(id),
    staleTime: Infinity,
  });

export const usePopUpJob = (): TReturnPopupJob => {
  const [get, set] = useRecoilState(PopupAjukanLamaran);
  return {
    setPopupStatus: (val) => set(val),
    getPopupStatus: get,
  };
};

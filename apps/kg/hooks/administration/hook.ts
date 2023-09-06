import { useRecoilState } from 'recoil';
import {
  TBiodataAdm,
  TBiodataResponse,
  TConstantsResponse,
  TFamilyAdm,
  TFamilyResponse,
  TFileAdm,
  TFileResponse,
  TGetAdmResponse,
  TStatusReturnAdministration,
} from '../../types/administration';
import { AdministrationStatusState } from '../../recoil/atoms/administration';
import {
  UseMutationResult,
  UseQueryResult,
  useMutation,
  useQuery,
} from '@tanstack/react-query';
import { TMetaErrorResponse } from '@kampus-gratis/utils';
import {
  constantsRequest,
  familyInformationRequest,
  fileInformationRequest,
  getAdmRequest,
  privateInformationRequest,
} from './request';

import {
  TReturnFileInformation,
  TReturnJobInformation,
  TReturnPrivateInformation,
} from '../../types/administration';
import {
  FileInformationState,
  JobInformationState,
  PrivateInformationState,
} from '../../recoil/atoms/administration';

export const useAdministrationStatus = (): TStatusReturnAdministration => {
  const [getStatus, setStatus] = useRecoilState(AdministrationStatusState);
  return {
    setAdministrationStatus: (val: string) => setStatus(val),
    getAdministrationStatus: getStatus,
  };
};

export const useGetAllAdministration = (): UseQueryResult<TGetAdmResponse> =>
  useQuery({
    queryKey: ['get-all-adminitration'],
    queryFn: async () => await getAdmRequest(),
  });

export const usePrivateInformation = (): UseMutationResult<
  TBiodataResponse,
  TMetaErrorResponse,
  TBiodataAdm,
  unknown
> => {
  return useMutation({
    mutationKey: ['private-information-post'],
    mutationFn: async (payload) => await privateInformationRequest(payload),
  });
};

export const useFamilyInformation = (): UseMutationResult<
  TFamilyResponse,
  TMetaErrorResponse,
  TFamilyAdm,
  unknown
> => {
  return useMutation({
    mutationKey: ['family-information-post'],
    mutationFn: async (payload) => await familyInformationRequest(payload),
  });
};

export const useFileInformation = (): UseMutationResult<
  TFileResponse,
  TMetaErrorResponse,
  TFileAdm,
  unknown
> => {
  return useMutation({
    mutationKey: ['file-information-post'],
    mutationFn: async (payload) => await fileInformationRequest(payload),
  });
};

export const useConstants = (): UseQueryResult<TConstantsResponse> =>
  useQuery({
    queryKey: ['get-constants-adm'],
    queryFn: async () => await constantsRequest(),
  });

export const usePrivateInformationStatus = (): TReturnPrivateInformation => {
  const [get, set] = useRecoilState(PrivateInformationState);
  return {
    setPrivateStatus: (val: boolean) => set(val),
    getPrivateStatus: get,
  };
};

export const useJobInformationStatus = (): TReturnJobInformation => {
  const [get, set] = useRecoilState(JobInformationState);
  return {
    setJobStatus: (val: boolean) => set(val),
    getJobStatus: get,
  };
};

export const useFileInformationStatus = (): TReturnFileInformation => {
  const [getStatus, setStatus] = useRecoilState(FileInformationState);
  return {
    setFileStatus: (val: boolean) => setStatus(val),
    getFileStatus: getStatus,
  };
};

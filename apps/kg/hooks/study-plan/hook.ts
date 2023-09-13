import {
  UseMutationResult,
  UseQueryResult,
  useMutation,
  useQuery,
} from '@tanstack/react-query';
import {
  DataCard,
  DataTable,
  OptionFaculty,
  TFacultyResponse,
  TMajorEnrollParams,
  TMajorEnrollResponse,
  TMajorResponse,
  TStudentSubjectContractResponse,
  TuseMajorContractData,
} from '../../types/study-plan';
import { useSession } from 'next-auth/react';
import { TMetaErrorResponse } from '@kampus-gratis/utils';
import {
  facultyRequest,
  majorContractRequest,
  majorEnrollRequest,
  majorGetByIdRequest,
} from './request';
import { useRecoilState } from 'recoil';
import {
  PopupModalConfirmCard,
  dataMajorContractState,
  dataStudyCardState,
  dataTableState,
  optionFacultyState,
} from '../../recoil/atoms/study-plan';

export const useFaculty = (): UseQueryResult<
  TFacultyResponse,
  TMetaErrorResponse
> => {
  const { data: session } = useSession();
  return useQuery({
    enabled: !!session,
    queryKey: ['get-faculty'],
    queryFn: async () => await facultyRequest(),
  });
};

export const useMajorById = (
  id: string | number
): UseQueryResult<TMajorResponse, TMetaErrorResponse> => {
  const { data: session } = useSession();
  return useQuery({
    enabled: !!session,
    queryKey: ['get-major-by-id', id],
    queryFn: async () => await majorGetByIdRequest(id as string),
  });
};

export const useMajorContract = (
  id: string
): UseQueryResult<TStudentSubjectContractResponse, TMetaErrorResponse> => {
  const { data: session } = useSession();
  return useQuery({
    enabled: !!session,
    queryKey: ['get-major-contract', id],
    queryFn: async () => await majorContractRequest(id),
  });
};

export const useDataMajorContract = (): TuseMajorContractData => {
  const [get, set] = useRecoilState(dataMajorContractState);

  return {
    getMajorContractData: get,
    setMajorContractData: (val) => set(val),
  };
};

export const useMajorEnroll = (): UseMutationResult<
  TMajorEnrollResponse,
  TMetaErrorResponse,
  TMajorEnrollParams,
  unknown
> => {
  // const { data: session } = useSession();
  return useMutation({
    mutationKey: ['post-major-enroll'],
    mutationFn: async (id) => await majorEnrollRequest(id),
  });
};

type OptionFacultyTypes = {
  setOptionFaculty: (val: Array<OptionFaculty>) => void;
  getOptionFaculty: Array<OptionFaculty>;
};

export const useOptionFaculty = (): OptionFacultyTypes => {
  const [getOptionFaculty, setOptionFaculty] =
    useRecoilState(optionFacultyState);
  return {
    setOptionFaculty: (val: Array<OptionFaculty>) => setOptionFaculty(val),
    getOptionFaculty: getOptionFaculty,
  };
};

type DataTableTypes = {
  setDataTable: (val: Array<DataTable>) => void;
  getDataTable: Array<DataTable>;
};

export const useDataTable = (): DataTableTypes => {
  const [getDataTable, setDataTable] = useRecoilState(dataTableState);
  return {
    setDataTable: (val: Array<DataTable>) => setDataTable(val),
    getDataTable: getDataTable,
  };
};

type DataCardTypes = {
  setDataCard: (val: Array<DataCard>) => void;
  getDataCard: Array<DataCard>;
};

export const useDataCard = (): DataCardTypes => {
  const [getDataCard, setDataCard] = useRecoilState(dataStudyCardState);
  return {
    setDataCard: (val: Array<DataCard>) => setDataCard(val),
    getDataCard: getDataCard,
  };
};

type ReturnTypes = {
  setPopupStatus: (val: boolean) => void;
  getPopupStatus: boolean;
};

export const usePopupConfirmCardStudy = (): ReturnTypes => {
  const [get, set] = useRecoilState(PopupModalConfirmCard);
  return {
    setPopupStatus: (val: boolean) => set(val),
    getPopupStatus: get,
  };
};

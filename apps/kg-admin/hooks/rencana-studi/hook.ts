import { UseQueryResult, useQuery } from "@tanstack/react-query";
import { TFacultyResponse, TMajorResponse, TSubjectResponse, TuseFacultyData, TuseMajorData, TuseSubjectData } from "apps/kg-admin/types/rencatastudi";
import { getFacultyRequest, getMajorRequest, getSubjectRequest } from "./request";
import { useRecoilState } from "recoil";
import { facultyDataState, majorDataState, subjectDataState } from "apps/kg-admin/recoil/atoms/rencana-studi";

export const useGetFaculty = (): UseQueryResult<
  TFacultyResponse
> => {
  return useQuery({
    queryKey: ['get-faculty'],
    queryFn: async () => await getFacultyRequest(),
  });
};

export const useFacultyData = (): TuseFacultyData => {
    const [get, set] = useRecoilState(facultyDataState);
    return {
      getFacultyData: get,
      setFacultyData: (val) => set(val),
    };
  };

  export const useGetMajor = (): UseQueryResult<
  TMajorResponse
> => {
  return useQuery({
    queryKey: ['get-major'],
    queryFn: async () => await getMajorRequest(),
  });
};

export const useMajorData = (): TuseMajorData => {
    const [get, set] = useRecoilState(majorDataState);
    return {
      getMajorData: get,
      setMajorData: (val) => set(val),
    };
  };

  export const useGetSubject = (): UseQueryResult<
  TSubjectResponse
> => {
  return useQuery({
    queryKey: ['get-subject'],
    queryFn: async () => await getSubjectRequest(),
  });
};

export const useSubjectData = (): TuseSubjectData => {
    const [get, set] = useRecoilState(subjectDataState);
    return {
      getSubjectData: get,
      setSubjectData: (val) => set(val),
    };
  };
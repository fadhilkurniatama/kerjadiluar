import { TMetaResponse, TMetaResponseSingle } from '@kampus-gratis/utils';

export type TSubject = {
  id: string;
  name: string;
  code: string;
  credit: number;
  level: number;
  thumbnail: string;
  semester: number;
  total_session: number;
  is_taken: boolean;
  major_id: string;
  major_name: string;
};

export type Major = {
  id: string;
  name: string;
};

export type TFilterData = {
  majors: Major[];
  semesters: number[];
  credits: number[];
  levels: number[];
};

export type TRencanaStudiResponse = TMetaResponse<TSubject>;
export type TStudyPlanFilter = TMetaResponseSingle<TFilterData>;

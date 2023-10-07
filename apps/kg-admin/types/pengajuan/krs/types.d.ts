import { TMetaResponseSingle } from '../../../../../libs/utils/src/types';

export type TAccRejectPayload = {
  student_id: string;
  subject_id: string;
};

export type TSubject = {
  name: string;
  credit: number;
  subject_id: string;
  student_subject_id: string;
  proof?: string;
};

export type TKrsDataItem = {
  subjects: Subject[];
  total_credit: number;
};

export type TPengajuanKrsData = {
  pending: TKrsDataItem;
  ongoing: TKrsDataItem;
  draft: TKrsDataItem;
  rejected: TKrsDataItem;
  total_plan_credit: number;
};

export type TPengajuanKrsResponse = TMetaResponseSingle<TPengajuanKrsData>;

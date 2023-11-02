import { TMetaResponseSingle } from '@kampus-gratis/utils';

export interface ConversionDetailMatkul {
  subject: Subject;
  sessions_details: SessionsDetail[];
  sessions_scores: SessionsScore[];
}

export interface Subject {
  name: string;
  duration_hours: number;
  credit: number;
}

export interface SessionsDetail {
  session_no: number;
  type: string;
  total_videos: number;
  total_documents: number;
  total_assignments: number;
}

export interface SessionsScore {
  session_no: number;
  type: string;
  module_score: string;
  quiz_score: string;
  assignment_score: string;
  average_score: string;
}

export type TConversionDetailMatkul =
  TMetaResponseSingle<ConversionDetailMatkul>;

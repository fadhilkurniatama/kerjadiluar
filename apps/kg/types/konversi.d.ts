import { TMetaResponseSingle } from '@kampus-gratis/utils';

export type perguruanAsalType = {
  id?: string;
  title?: string;
};

export type prodiAsalType = {
  id?: string;
  title?: string;
};

export type jurusanAsalType = {
  id?: string;
  title?: string;
};

export type TSyaratKonversi = {
  isOpen: boolean;
  handleClose: () => void;
};

export interface TTableEvaluasi {
  id: number;
  kode: string;
  nama_matkul: string;
  sks: number;
  nama_matkul_asal: string;
  sks_asal: number;
  nilai_akhir: string;
  form_evaluasi_diri: string;
  status_evaluasi_diri: string;
  action: string;
}

export interface ConversionDetailMatkul {
  subject: Subject;
  subject_outcomes: SubjectOutcome[];
  sessions_details: SessionsDetail[];
  sessions_scores: SessionsScore[];
}

export interface Subject {
  name: string;
  duration_hours: number;
  credit: number;
}

export interface SubjectOutcome {
  criteria: string;
  score: number;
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

export type TUseStateDetailMatkulConversion = {
  getDetailMatkulConversion: ConversionDetailMatkul;
  setDetailMatkulConversion: (val: ConversionDetailMatkul) => void;
};

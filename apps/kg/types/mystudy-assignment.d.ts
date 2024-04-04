import { TMetaResponseSingle } from '@mknows-frontend-services/utils';

export type TuseMyStudyAssignmentItem = {
  getMyStudyAssignmentItem: TMyStudyAssignmentItem | null;
  setMyStudyAssignmentItem: (val: TMyStudyAssignmentItem) => void;
};

// Service API

export type TMyStudyAssignmentItem = {
  assignment: TAssignment;
  student_progress: TStudentProgress;
};

export type TAssignment = {
  id: string;
  assignment_documents: TAssignmentDocument[];
  title: string;
  desc: string;
  duration_days: number;
  session_assignment: TSessionAssignment;
  timestamp_created: string;
};

type TAssignmentDocument = {
  document_url: string;
  document_filename: string;
};

type TSessionAssignment = {
  session_no: number;
  subject_session: TSubjectSession;
};

type TSubjectSession = {
  id: string;
  name: string;
  teacher_subject: TTeacherSubject;
};

type TTeacherSubject = {
  full_name: string;
};

export type TStudentProgress = {
  status: string;
  type: string;
  score: number;
  is_late: boolean;
  assignment_answer: TAssignmentAnswer[] | null;
  timestamp_taken: string;
  timestamp_submitted: string;
  deadline: string;
};

type TAssignmentAnswer = {
  document_url: string;
  document_filename: string;
};

export type TMyStudyAssignmentResponse =
  TMetaResponseSingle<TMyStudyAssignmentItem>;

export type TPayloadRequest = {
  files: File[] | null;
  filesToDelete?: string[] | string | null;
};

export type TMyStudyAssignmentSubmissionPayload = {
  id: string;
  req: TPayloadRequest;
};


// v2

export type TListAssignmentResponse = TMetaResponseSingle<TListAssignmentItem>;

export interface TListAssignmentItem {
  detail: TAssignmentDetail
  assignments: TListAssignment[]
}

export interface TAssignmentDetail {
  subject_id: string
  subject_name: string
  session_id: string
  session_no: number
  session_type: string
}

export interface TListAssignment {
  id: string
  session_id: string
  module_id: any
  title: string
  desc: string
  duration_days: number
  documents: TAssignmentDocumentItem[]
  progress: TProgressAssignmentItem
}

export interface TAssignmentDocumentItem {
  id: string
  assignment_id: string
  document_id: any
  document_url: string
  document_filename: string
}

export interface TProgressAssignmentItem {
  id: string
  is_late: boolean
  student_id: string
  session_id: string
  subject_id: string
  assignment_id: string
  type: string
  status: string
  deadline: string
  timestamp_taken: string
  updated_at: string
  created_at: string
  module_id: any
  score: any
  timestamp_scored: any
  timestamp_submitted: any
  deleted_at: any
}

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

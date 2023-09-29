import { TMetaResponse, TMetaResponseSingle } from '@kampus-gratis/utils';

export type ConfirmModulTypes = {
  setConfirmModul: (val: boolean) => void;
  getConfirmModul: boolean;
};

export type TModuleItem = {
  id: string;
  total_videos: string;
  total_documents: string;
  is_all_video_seen: boolean;
  title: string;
  description: string;
  submitted?: boolean;
};

export type TModuleResponse = TMetaResponse<TModuleItem>;

export type TusePopupConfirmModul = {
  setPopupStatus: (val: boolean) => void;
  getPopupStatus: boolean;
};

export type TVideoItem = {
  id: string;
  title: string;
  desc: string;
  youtubeId: string;
};

type TModuleModuleVideo = {
  id: string;
  module_id: string;
  url: string;
  title: string;
  description: string;
};

type TModuleModuleDocument = {
  id: string;
  document_file: string;
  module_id: string;
  title: string;
};

export type TModuleContentItem = {
  id: string;
  session_id: string;
  document_id: string[];
  video_id: string;
  duration_sec: number;
  title: string;
  description: string;
  module_moduleVideos: TModuleModuleVideo[];
  module_moduleDocuments: TModuleModuleDocument[];
  status: string;
};

type TWatchedVideoProgressItem = {
  id: string;
  student_id: string;
  video_id: string;
  updated_at: string;
  created_at: string;
  deleted_at: string;
};

export type TModuleContentResponse = TMetaResponseSingle<TModuleContentItem>;
export type TWatchedVideoProgressReponse =
  TMetaResponseSingle<TWatchedVideoProgressItem>;

type TModuleResumeItem = {
  student_id: string;
  subject_id: string;
  status: string;
  type: string;
  score: string;
  is_late: string;
  timestamp_taken: string;
  timestamp_submitted: string;
};

type TModuleResumePayloadReq = {
  module_answer: string;
};

export type TModuleResumePayload = {
  id: number | string;
  req: TModuleResumePayloadReq;
};

export type TModuleResumeResponse = TMetaResponseSingle<TModuleResumeItem>;

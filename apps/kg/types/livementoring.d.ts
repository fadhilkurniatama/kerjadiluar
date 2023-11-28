import { TMetaResponse } from '@kampus-gratis/utils';

export interface TTheacher {
  id: string;
  full_name: string;
  avatar: string | null;
}

export interface TLiveMentoring {
  id: string;
  session: number;
  title: string;
  content: string;
  teacher: TTheacher;
}

export interface TLiveResponse {
  code: number;
  status: string;
  message: string;
  data: TLiveMentoring[];
}
export type TLiveMentoringResponse = TMetaResponse<TLiveMentoring>;

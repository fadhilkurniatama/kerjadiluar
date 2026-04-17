export type TInterviewStatus =
  | 'scheduled'
  | 'confirmed'
  | 'completed'
  | 'cancelled';
export type TInterviewResult = 'passed' | 'failed' | 'pending';
export type TInterviewType = 'online' | 'offline';

export type TInterview = {
  id: string;
  userId: string;
  matchId: string;
  lowonganTitle: string;
  company: string;
  country: string;
  interviewDate: string;
  interviewTime: string;
  type: TInterviewType;
  location?: string;
  meetingLink?: string;
  interviewer: string;
  status: TInterviewStatus;
  result: TInterviewResult;
  notes?: string;
  confirmedAt?: string;
};

export type TInterviewFilters = {
  search?: string;
  status?: TInterviewStatus;
  result?: TInterviewResult;
  type?: TInterviewType;
  page?: number;
  limit?: number;
};

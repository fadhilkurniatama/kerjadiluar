import { Country } from '@/types/common';

export type TMatchingStatus = 'suggested' | 'approved' | 'rejected';

export type TMatchingCriteria = {
  bahasa: number;
  skill: number;
  experience: number;
  tipe: number;
  gaji: number;
};

export type TMatching = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  cvUrl: string;
  lowonganId: string;
  lowonganTitle: string;
  company: string;
  country: Country;
  score: number;
  criteria: TMatchingCriteria;
  status: TMatchingStatus;
  reviewedBy?: string;
  reviewedAt?: string;
  adminNotes?: string;
  createdAt: string;
};

export type TMatchingFilters = {
  search?: string;
  status?: TMatchingStatus;
  country?: Country;
  minScore?: number;
  page?: number;
  limit?: number;
};

export type TCvReviewForm = {
  status: TMatchingStatus;
  adminNotes?: string;
};

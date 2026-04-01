import { Country } from '@/types/common';

export type TLowongan = {
  id: string;
  title: string;
  company: string;
  country: Country;
  type: 'full-time' | 'contract';
  status: 'open' | 'closed';
  salary: string;
  description: string;
  requirements: string[];
  deadline: string;
  postedAt: string;
  applicantCount: number;
};

export type TLowonganApplicant = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  appliedAt: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  matchScore?: number;
};

export type TLowonganDetail = TLowongan & {
  applicants: TLowonganApplicant[];
};

export type TLowonganFilters = {
  search?: string;
  country?: Country;
  type?: 'full-time' | 'contract';
  status?: 'open' | 'closed';
  page?: number;
  limit?: number;
};

export type TLowonganForm = {
  title: string;
  company: string;
  country: Country;
  type: 'full-time' | 'contract';
  description: string;
  requirements: string[];
  salary: string;
  deadline: string;
  status: 'open' | 'closed';
};

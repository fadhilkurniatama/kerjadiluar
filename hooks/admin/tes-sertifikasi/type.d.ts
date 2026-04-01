import { PaginatedResponse } from '@/types/common';

export type TTesType = 'bahasa' | 'teknis' | 'keahlian';
export type TTesLevel =
  | 'N5'
  | 'N4'
  | 'N3'
  | 'N2'
  | 'N1'
  | 'TOPIK1'
  | 'TOPIK2'
  | 'TOPIK3'
  | 'TOPIK4'
  | 'TOPIK5'
  | 'TOPIK6'
  | 'basic'
  | 'intermediate'
  | 'advanced';

export type TTes = {
  id: string;
  name: string;
  type: TTesType;
  typeLabel: string;
  level: TTesLevel;
  duration: string;
  passingScore: number;
  price: number;
  isFree: boolean;
  schedule: string;
  isRequired: boolean;
  description: string;
  status: 'draft' | 'published' | 'archived';
  participantCount: number;
  passRate: number;
  createdAt: string;
};

export type TTesResult = {
  id: string;
  tesId: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  score: number;
  passed: boolean;
  takenAt: string;
  certificateUrl?: string;
};

export type TTesDetail = TTes & {
  results: TTesResult[];
};

export type TTesFilters = {
  search?: string;
  type?: TTesType;
  level?: TTesLevel;
  isRequired?: boolean;
  status?: 'draft' | 'published' | 'archived';
  page?: number;
  limit?: number;
};

export type TTesForm = {
  name: string;
  type: TTesType;
  level: TTesLevel;
  duration: string;
  passingScore: number;
  price: number;
  isFree: boolean;
  schedule: string;
  isRequired: boolean;
  description: string;
  status: 'draft' | 'published' | 'archived';
};

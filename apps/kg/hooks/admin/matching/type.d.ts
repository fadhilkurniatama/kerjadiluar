export type TMatching = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  lowonganId: string;
  lowonganTitle: string;
  company: string;
  score: number; // 0-100
  criteria: {
    bahasa: number;
    skill: number;
    experience: number;
    contractType: number;
    salary: number;
  };
  status: 'suggested' | 'approved' | 'rejected';
  reviewedBy?: string;
  reviewedAt?: string;
};

export type TCVReview = {
  id: string;
  participantId: string;
  participantName: string;
  cvUrl: string;
  cvFileName: string;
  uploadedAt: string;
  score?: number;
  notes?: string;
  status: 'pending' | 'reviewed';
  reviewedBy?: string;
};

export type TMatchingFilters = {
  search?: string;
  status?: 'suggested' | 'approved' | 'rejected';
  minScore?: number;
  page?: number;
  limit?: number;
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

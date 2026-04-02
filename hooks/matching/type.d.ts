export type TMatchStatus = 'pending' | 'matched' | 'not-matched';

export type TMatch = {
  id: string;
  userId: string;
  lowonganId: string;
  lowonganTitle: string;
  company: string;
  country: 'Jepang' | 'Korea Selatan';
  position: string;
  salary: string;
  matchScore: number; // 0-100
  status: TMatchStatus;
  matchedAt: string;
  reasons: string[]; // alasan match/tidak match
};

export type TMatchFilters = {
  search?: string;
  status?: TMatchStatus;
  country?: string;
  page?: number;
  limit?: number;
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type FilterParams = {
  search?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
};

export type DocumentStatus = 'pending' | 'approved' | 'rejected';

export type Country = 'jp' | 'kr';

export const COUNTRIES: Record<Country, { label: string; flag: string }> = {
  jp: { label: 'Jepang', flag: '🇯🇵' },
  kr: { label: 'Korea Selatan', flag: '🇰🇷' },
};

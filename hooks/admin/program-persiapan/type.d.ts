export type TProgramPersiapan = {
  id: string;
  name: string;
  category: 'bahasa' | 'teknis' | 'softskill';
  categoryLabel: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  duration: string;
  totalModules: number;
  thumbnail: string;
  price: number;
  isFree: boolean;
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
};

export type TProgramFilters = {
  search?: string;
  category?: 'bahasa' | 'teknis' | 'softskill';
  level?: 'beginner' | 'intermediate' | 'advanced';
  status?: 'draft' | 'published' | 'archived';
  isFree?: boolean;
  page?: number;
  limit?: number;
};

export type TProgramForm = {
  name: string;
  category: 'bahasa' | 'teknis' | 'softskill';
  level: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  duration: string;
  totalModules: number;
  thumbnail: string;
  price: number;
  isFree: boolean;
  status: 'draft' | 'published' | 'archived';
};

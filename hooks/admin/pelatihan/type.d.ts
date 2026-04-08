export type TPelatihanCategory =
  | 'bahasa-jepang'
  | 'bahasa-korea'
  | 'budaya-kerja'
  | 'cv-resume'
  | 'interview'
  | 'portofolio';

export type TPelatihan = {
  id: string;
  name: string;
  category: TPelatihanCategory;
  categoryLabel: string;
  instructor: string;
  duration: string;
  schedule: string;
  capacity: number;
  enrolled: number;
  price: number;
  isFree: boolean;
  thumbnail: string;
  description: string;
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
};

export type TPelatihanProgress = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  progress: number; // 0-100
  completedModules: number;
  totalModules: number;
  startedAt: string;
  completedAt?: string;
  status: 'in-progress' | 'completed' | 'dropped';
};

export type TPelatihanDetail = TPelatihan & {
  participants: TPelatihanProgress[];
};

export type TPelatihanFilters = {
  search?: string;
  category?: TPelatihanCategory;
  status?: 'draft' | 'published' | 'archived';
  isFree?: boolean;
  page?: number;
  limit?: number;
};

export type TPelatihanForm = {
  name: string;
  category: TPelatihanCategory;
  description: string;
  instructor: string;
  duration: string;
  schedule: string;
  capacity: number;
  price: number;
  isFree: boolean;
  thumbnail: string;
  status: 'draft' | 'published' | 'archived';
};

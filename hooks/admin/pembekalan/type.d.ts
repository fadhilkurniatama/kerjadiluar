export type TPembekalanModule = {
  id: string;
  title: string;
  description: string;
  duration: string;
  order: number;
};

export type TPembekalan = {
  id: string;
  title: string;
  description: string;
  modules: TPembekalanModule[];
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
};

export type TPembekalanProgress = {
  id: string;
  participantId: string;
  participantName: string;
  completedModules: number;
  totalModules: number;
  progress: number;
  status: 'in-progress' | 'completed' | 'not-started';
  startedAt?: string;
  completedAt?: string;
};

export type TPembekalanDetail = TPembekalan & {
  participants: TPembekalanProgress[];
};

export type TPembekalanForm = {
  title: string;
  description: string;
  modules: Omit<TPembekalanModule, 'id'>[];
  status: 'draft' | 'published' | 'archived';
};

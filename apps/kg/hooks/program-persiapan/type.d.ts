export type TProgramPersiapanItem = {
  id: string;
  name: string;
  description: string;
  duration: string;
  category: 'bahasa' | 'teknis' | 'softskill';
  level: 'beginner' | 'intermediate' | 'advanced';
  thumbnail: string;
  total_modules: number;
  is_free: boolean;
};

export type TProgramPersiapanResponse = {
  code: number;
  status: string;
  message: string;
  data: TProgramPersiapanItem[];
};

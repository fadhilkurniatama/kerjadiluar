export type TSolusiLengkapItem = {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'dokumen' | 'pelatihan' | 'penempatan';
  steps: string[];
};

export type TSolusiLengkapResponse = {
  code: number;
  status: string;
  message: string;
  data: TSolusiLengkapItem[];
};

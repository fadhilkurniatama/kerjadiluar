export type TCaraKerjaStep = {
  id: string;
  order: number;
  title: string;
  description: string;
  icon: string;
  isActive: boolean;
};

export type TCaraKerjaForm = Omit<TCaraKerjaStep, 'id'>;

export type TSolusiItem = {
  id: string;
  title: string;
  description: string;
  category: 'persiapan' | 'penempatan' | 'pendampingan';
  isActive: boolean;
};

export type TSolusiForm = Omit<TSolusiItem, 'id'>;

export type TFaq = {
  id: string;
  question: string;
  answer: string;
  order: number;
  isActive: boolean;
};

export type TFaqForm = Omit<TFaq, 'id'>;

export type TSolusiLengkapItem = {
  id: string;
  type: string;
  title: string;
  description: string;
  category: string;
  icon: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type TSolusiLengkapResponse = {
  code: number;
  status: string;
  message: string;
  data: TSolusiLengkapItem[];
};

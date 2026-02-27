export type TPilihanPaketItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  features: string[];
  is_popular: boolean;
  duration: string;
};

export type TPilihanPaketResponse = {
  code: number;
  status: string;
  message: string;
  data: TPilihanPaketItem[];
};

export type TRekrutmenKerjasamaItem = {
  id: string;
  name: string;
  company: string;
  country: string;
  sector: string;
  description: string;
  quota: number;
  deadline: string;
  requirements: string[];
  benefits: string[];
  status: 'active' | 'closed';
  logo: string;
  createdAt: string;
};

export type TRekrutmenKerjasamaResponse = {
  code: number;
  status: string;
  message: string;
  data: TRekrutmenKerjasamaItem[];
};

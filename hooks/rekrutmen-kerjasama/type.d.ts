export type TRekrutmenKerjasamaItem = {
  id: number;
  company_name: string;
  country: string;
  industry: string;
  position_available: string;
  salary_range: string;
  contract_duration: string;
  requirements: string[];
  benefits: string[];
  status: 'active' | 'closed';
};

export type TRekrutmenKerjasamaResponse = {
  code: number;
  status: string;
  message: string;
  data: TRekrutmenKerjasamaItem[];
};

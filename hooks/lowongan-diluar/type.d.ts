export type TLowonganDiluarItem = {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: 'full-time' | 'contract';
  status: 'open' | 'closed';
  description: string;
  requirements: string[];
  created_at: string;
};

export type TLowonganDiluarResponse = {
  code: number;
  status: string;
  message: string;
  data: TLowonganDiluarItem[];
};

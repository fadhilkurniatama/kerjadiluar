export type TWawancaraPersetujuanItem = {
  id: number;
  company_name: string;
  position: string;
  interview_date: string;
  interview_type: 'online' | 'offline';
  location: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes: string;
};

export type TWawancaraPersetujuanResponse = {
  code: number;
  status: string;
  message: string;
  data: TWawancaraPersetujuanItem[];
};

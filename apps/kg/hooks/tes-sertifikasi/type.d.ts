export type TTesSertifikasiItem = {
  id: number;
  name: string;
  description: string;
  type: 'bahasa' | 'teknis' | 'keahlian';
  level: string;
  duration: string;
  passing_score: number;
  fee: string;
  next_schedule: string;
  is_required: boolean;
};

export type TTesSertifikasiResponse = {
  code: number;
  status: string;
  message: string;
  data: TTesSertifikasiItem[];
};

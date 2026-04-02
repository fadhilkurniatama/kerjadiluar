export type TPembiayaanType = 'cicilan' | 'beasiswa' | 'sponsor';

export type TPembiayaanSkema = {
  id: string;
  name: string;
  type: TPembiayaanType;
  typeLabel: string;
  description: string;
  terms: string[];
  minAmount: number;
  maxAmount: number;
  interestRate: number;
  status: 'active' | 'inactive';
  createdAt: string;
};

export type TPembiayaanPengajuan = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  skemaId: string;
  skemaName: string;
  skemaType: TPembiayaanType;
  amount: number;
  status: 'pending' | 'approved' | 'rejected' | 'disbursed';
  reviewedBy?: string;
  notes?: string;
  createdAt: string;
};

export type TPembiayaanSkemaForm = {
  name: string;
  type: TPembiayaanType;
  description: string;
  terms: string[];
  minAmount: number;
  maxAmount: number;
  interestRate: number;
  status: 'active' | 'inactive';
};

export type TPengajuanFilters = {
  search?: string;
  status?: 'pending' | 'approved' | 'rejected' | 'disbursed';
  page?: number;
  limit?: number;
};

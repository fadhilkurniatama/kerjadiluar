export type TKontrakType = 'program' | 'kerja-ln';
export type TKontrakStatus =
  | 'draft'
  | 'in-review'
  | 'pending-signature'
  | 'active'
  | 'completed'
  | 'terminated';

export type TKontrak = {
  id: string;
  type: TKontrakType;
  typeLabel: string;
  participantId: string;
  participantName: string;
  company: string;
  position: string;
  duration: string;
  startDate: string;
  endDate: string;
  salary: string;
  benefits: string[];
  documentUrl?: string;
  status: TKontrakStatus;
  reviewedBy?: string;
  createdAt: string;
};

export type TKontrakFilters = {
  search?: string;
  type?: TKontrakType;
  status?: TKontrakStatus;
  page?: number;
  limit?: number;
};

export type TKontrakForm = {
  type: TKontrakType;
  participantId: string;
  company: string;
  position: string;
  duration: string;
  startDate: string;
  endDate: string;
  salary: string;
  benefits: string[];
  documentUrl?: string;
  status: TKontrakStatus;
};

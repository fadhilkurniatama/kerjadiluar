export type TVisaType = {
  id: string;
  name: string;
  country: 'jp' | 'kr';
  description: string;
  requirements: string[];
  processTime: string;
  cost: string;
  status: 'active' | 'inactive';
};

export type TVisaDocument = {
  id: string;
  name: string;
  fileUrl: string;
  status: 'pending' | 'approved' | 'rejected';
  notes?: string;
};

export type TVisaApplication = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  visaTypeId: string;
  visaTypeName: string;
  country: 'jp' | 'kr';
  status: 'pending' | 'in-process' | 'approved' | 'rejected';
  documents: TVisaDocument[];
  submittedAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
  notes?: string;
};

export type TVisaStats = {
  pending: number;
  inProcess: number;
  approved: number;
  rejected: number;
};

export type TVisaFilters = {
  search?: string;
  country?: 'jp' | 'kr';
  status?: 'pending' | 'in-process' | 'approved' | 'rejected';
  page?: number;
  limit?: number;
};

export type TVisaTypeForm = {
  name: string;
  country: 'jp' | 'kr';
  description: string;
  requirements: string[];
  processTime: string;
  cost: string;
  status: 'active' | 'inactive';
};

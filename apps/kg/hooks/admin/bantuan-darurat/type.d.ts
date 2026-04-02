export type TEmergencyContactType =
  | 'medis'
  | 'hukum'
  | 'kecelakaan'
  | 'kehilangan-dokumen'
  | 'kekerasan';

export type TEmergencyContact = {
  id: string;
  type: TEmergencyContactType;
  name: string;
  phone: string;
  whatsapp: string;
  is24h: boolean;
  country: 'jp' | 'kr' | 'all';
  description: string;
  status: 'active' | 'inactive';
};

export type TEmergencyReport = {
  id: string;
  participantId: string;
  participantName: string;
  type: TEmergencyContactType;
  description: string;
  status: 'reported' | 'in-progress' | 'resolved';
  reportedAt: string;
  handledBy?: string;
  handlingNotes?: string;
  resolvedAt?: string;
};

export type TEmergencyContactForm = {
  type: TEmergencyContactType;
  name: string;
  phone: string;
  whatsapp: string;
  is24h: boolean;
  country: 'jp' | 'kr' | 'all';
  description: string;
  status: 'active' | 'inactive';
};

export type TEmergencyFilters = {
  search?: string;
  type?: TEmergencyContactType;
  status?: 'active' | 'inactive';
  page?: number;
  limit?: number;
};

export type TReportFilters = {
  search?: string;
  type?: TEmergencyContactType;
  status?: 'reported' | 'in-progress' | 'resolved';
  page?: number;
  limit?: number;
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

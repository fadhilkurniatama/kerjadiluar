import { Country } from '@/types/common';

export type TRepatirasStatus = 'kontrak-habis' | 'tiket-diproses' | 'dalam-perjalanan' | 'sudah-tiba';

export type TRepatriasi = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  country: Country;
  company: string;
  contractEndDate: string;
  status: TRepatirasStatus;
  ticketInfo?: string;
  notes?: string;
};

export type TExitInterview = {
  id: string;
  participantId: string;
  participantName: string;
  country: Country;
  company: string;
  rating: 1 | 2 | 3 | 4 | 5;
  pengalaman: string;
  saran: string;
  rencanaPulang: string;
  submittedAt: string;
};

export type TAlumni = {
  id: string;
  participantId: string;
  participantName: string;
  country: Country;
  company: string;
  returnDate: string;
  status: 'tiba' | 'dalam-perjalanan';
};

export type TRepatirasFilters = {
  status?: TRepatirasStatus;
  country?: Country;
  page?: number;
  limit?: number;
};

import { Country } from '@/types/common';

export type TRekrutmenPosition = {
  id: string;
  title: string;
  salary: string;
  contractDuration: string;
  requirements: string[];
  benefits: string[];
  availableSlots: number;
  filledSlots: number;
};

export type TRekrutmen = {
  id: string;
  name: string;
  country: Country;
  industry: string;
  positions: TRekrutmenPosition[];
  status: 'active' | 'closed';
  contactPerson: string;
  contactEmail: string;
  createdAt: string;
};

export type TRekrutmenDetail = TRekrutmen & {
  assignedParticipants: {
    id: string;
    name: string;
    email: string;
    position: string;
    status: 'assigned' | 'interviewing' | 'accepted' | 'rejected';
  }[];
};

export type TRekrutmenFilters = {
  search?: string;
  country?: Country;
  industry?: string;
  status?: 'active' | 'closed';
  page?: number;
  limit?: number;
};

export type TRekrutmenForm = {
  name: string;
  country: Country;
  industry: string;
  contactPerson: string;
  contactEmail: string;
  positions: Omit<TRekrutmenPosition, 'id' | 'filledSlots'>[];
  status: 'active' | 'closed';
};

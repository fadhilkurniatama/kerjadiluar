export type TPerjalanan = {
  id: string;
  participantId: string;
  participantName: string;
  route: string;
  airline: string;
  departureDate: string;
  status: 'planned' | 'booked' | 'departed' | 'arrived';
  ticketNumber?: string;
  estimatedCost: string;
  notes?: string;
};

export type TAsuransi = {
  id: string;
  participantId: string;
  participantName: string;
  packageName: string;
  provider: string;
  coverage: string[];
  premiumMonthly: string;
  validUntil: string;
  status: 'active' | 'expired' | 'pending';
};

export type TPerjalananFilters = {
  search?: string;
  status?: 'planned' | 'booked' | 'departed' | 'arrived';
  page?: number;
  limit?: number;
};

export type TAsuransiFilters = {
  search?: string;
  status?: 'active' | 'expired' | 'pending';
  page?: number;
  limit?: number;
};

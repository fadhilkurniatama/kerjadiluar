export type TTiketStatus = 'open' | 'in-progress' | 'resolved';

export type TTiket = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  subject: string;
  message: string;
  status: TTiketStatus;
  assignedTo?: string;
  resolvedAt?: string;
  createdAt: string;
};

export type TTiketFilters = {
  search?: string;
  status?: TTiketStatus;
  page?: number;
  limit?: number;
};

export type TWellbeing = {
  id: string;
  participantId: string;
  participantName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  catatan?: string;
  createdAt: string;
  needsFollowUp: boolean;
};

export type TWellbeingFilters = {
  needsFollowUp?: boolean;
  page?: number;
  limit?: number;
};

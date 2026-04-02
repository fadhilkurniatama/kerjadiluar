export type TWawancara = {
  id: string;
  participantId: string;
  participantName: string;
  company: string;
  position: string;
  date: string;
  time: string;
  type: 'online' | 'offline';
  location: string;
  interviewer: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  result?: 'passed' | 'failed' | 'pending';
  notes?: string;
  cancelReason?: string;
  createdAt: string;
};

export type TWawancaraFilters = {
  search?: string;
  status?: 'scheduled' | 'completed' | 'cancelled';
  type?: 'online' | 'offline';
  result?: 'passed' | 'failed' | 'pending';
  page?: number;
  limit?: number;
};

export type TWawancaraForm = {
  participantId: string;
  company: string;
  position: string;
  date: string;
  time: string;
  type: 'online' | 'offline';
  location: string;
  interviewer: string;
  notes?: string;
};

export type TLamaran = {
  id: string;
  lowonganId: string;
  lowonganTitle: string;
  companyName: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  participantPhone: string;
  appliedAt: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  matchScore?: number;
  notes?: string;
};

export type TLamaranDetail = TLamaran & {
  participantProfile: {
    birthDate: string;
    gender: 'laki-laki' | 'perempuan';
    address: string;
    education: string;
    experience: string;
    skills: string[];
  };
  lowonganDetails: {
    country: 'jp' | 'kr';
    type: 'full-time' | 'contract';
    salary: string;
    deadline: string;
  };
};

export type TLamaranFilters = {
  search?: string;
  status?: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  lowonganId?: string;
  page?: number;
  limit?: number;
};

export type TLamaranUpdateStatus = {
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  notes?: string;
  matchScore?: number;
};

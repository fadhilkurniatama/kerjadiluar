export type TKontrakKerjaStatus = 'draft' | 'pending-signature' | 'active' | 'completed';

export type TKontrakKerja = {
  id: string;
  perusahaan: string;
  negara: 'Jepang' | 'Korea';
  industri: string;
  posisi: string;
  gaji: string;
  benefits: string[];
  durasi: string;
  startDate: string;
  endDate: string;
  status: TKontrakKerjaStatus;
  documentUrl?: string;
};

export type TKontrakStatus = 'draft' | 'review' | 'pending-signature' | 'active';

export type TKontrakProgram = {
  id: string;
  status: TKontrakStatus;
  durasi: string;
  tanggalMulai: string;
  tanggalSelesai: string;
  terms: string[];
  benefits: string[];
  documentUrl?: string;
};

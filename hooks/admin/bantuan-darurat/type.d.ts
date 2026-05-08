export type TPrioritas = 'high' | 'medium' | 'low';
export type TStatusTiket = 'open' | 'in_progress' | 'resolved';

export interface TTicket {
  id: string;
  user_id: string;
  subject: string;
  message: string;
  category: string;
  priority: TPrioritas;
  status: TStatusTiket;
  created_at: string;
  updated_at: string;
}

export interface TTicketFilters {
  search?: string;
  status?: TStatusTiket | '';
  page?: number;
  limit?: number;
}

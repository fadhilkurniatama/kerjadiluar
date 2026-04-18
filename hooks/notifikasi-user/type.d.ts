export type TNotifikasiType = 'info' | 'success' | 'warning' | 'pipeline';

export type TNotifikasi = {
  id: string;
  type: TNotifikasiType;
  title: string;
  message: string;
  isRead: boolean;
  link?: string;
  createdAt: string;
};

export type TModulStatus = 'selesai' | 'progress' | 'terkunci';

export type TModulPembekalan = {
  id: string;
  title: string;
  description: string;
  icon: string;
  progress: number;
  status: TModulStatus;
  totalMateri: number;
  materiSelesai: number;
};

export type TChecklistItem = {
  id: string;
  label: string;
  done: boolean;
};

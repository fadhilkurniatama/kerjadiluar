export type TPelatihanItem = {
  id: number;
  name: string;
  description: string;
  category: 'bahasa' | 'teknis' | 'budaya';
  duration: string;
  schedule: string;
  instructor: string;
  capacity: number;
  enrolled: number;
  thumbnail: string;
  is_free: boolean;
};

export type TPelatihanResponse = {
  code: number;
  status: string;
  message: string;
  data: TPelatihanItem[];
};

export type TPendampinganTempatTinggalItem = {
  id: number;
  name: string;
  type: 'asrama' | 'apartemen' | 'share-house';
  country: string;
  city: string;
  monthly_cost: string;
  facilities: string[];
  description: string;
  capacity: number;
  available_units: number;
};

export type TPendampinganTempatTinggalResponse = {
  code: number;
  status: string;
  message: string;
  data: TPendampinganTempatTinggalItem[];
};

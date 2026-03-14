export type TVisaIzinTinggalItem = {
  id: number;
  visa_type: string;
  country: string;
  description: string;
  processing_time: string;
  documents_required: string[];
  fee: string;
  status: 'available' | 'unavailable';
};

export type TVisaIzinTinggalResponse = {
  code: number;
  status: string;
  message: string;
  data: TVisaIzinTinggalItem[];
};

export type TPaket = {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
  features: string[];
  isPopular: boolean;
  isEnterprise: boolean;
  status: 'active' | 'inactive';
  subscriberCount: number;
  createdAt: string;
};

export type TPaymentHistory = {
  id: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  paketName: string;
  amount: number;
  paymentMethod: string;
  status: 'paid' | 'pending' | 'failed' | 'refunded';
  paidAt: string;
};

export type TPaketForm = {
  name: string;
  price: number;
  duration: string;
  description: string;
  features: string[];
  isPopular: boolean;
  isEnterprise: boolean;
  status: 'active' | 'inactive';
};

export type TPaymentFilters = {
  search?: string;
  status?: 'paid' | 'pending' | 'failed' | 'refunded';
  page?: number;
  limit?: number;
};

export type TAkomodasiType = 'asrama' | 'share-house' | 'apartemen';

export type TAkomodasi = {
  id: string;
  name: string;
  type: TAkomodasiType;
  typeLabel: string;
  country: 'jp' | 'kr';
  city: string;
  monthlyFee: number;
  isFree: boolean;
  description: string;
  facilities: string[];
  capacity: number;
  availableUnits: number;
  images: string[];
  status: 'active' | 'inactive';
  createdAt: string;
};

export type TAkomodasiFilters = {
  search?: string;
  type?: TAkomodasiType;
  country?: 'jp' | 'kr';
  status?: 'active' | 'inactive';
  page?: number;
  limit?: number;
};

export type TAkomodasiForm = {
  name: string;
  type: TAkomodasiType;
  country: 'jp' | 'kr';
  city: string;
  monthlyFee: number;
  isFree: boolean;
  description: string;
  facilities: string[];
  capacity: number;
  availableUnits: number;
  images: string[];
  status: 'active' | 'inactive';
};

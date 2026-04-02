import { TPerjalanan, TAsuransi, TPerjalananFilters, TAsuransiFilters } from './type';
import { MOCK_PERJALANAN, MOCK_ASURANSI } from './constant';

export const getPerjalanan = async (
  filters?: TPerjalananFilters
): Promise<{ data: TPerjalanan[]; total: number }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_PERJALANAN];

      if (filters?.search) {
        const search = filters.search.toLowerCase();
        filtered = filtered.filter(
          (item) =>
            item.participantName.toLowerCase().includes(search) ||
            item.route.toLowerCase().includes(search) ||
            item.airline.toLowerCase().includes(search)
        );
      }

      if (filters?.status) {
        filtered = filtered.filter((item) => item.status === filters.status);
      }

      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const start = (page - 1) * limit;
      const end = start + limit;
      const paginated = filtered.slice(start, end);

      resolve({
        data: paginated,
        total: filtered.length,
      });
    }, 500);
  });
};

export const getAsuransi = async (
  filters?: TAsuransiFilters
): Promise<{ data: TAsuransi[]; total: number }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_ASURANSI];

      if (filters?.search) {
        const search = filters.search.toLowerCase();
        filtered = filtered.filter(
          (item) =>
            item.participantName.toLowerCase().includes(search) ||
            item.packageName.toLowerCase().includes(search) ||
            item.provider.toLowerCase().includes(search)
        );
      }

      if (filters?.status) {
        filtered = filtered.filter((item) => item.status === filters.status);
      }

      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const start = (page - 1) * limit;
      const end = start + limit;
      const paginated = filtered.slice(start, end);

      resolve({
        data: paginated,
        total: filtered.length,
      });
    }, 500);
  });
};

export const updatePerjalananStatus = async (
  id: string,
  status: 'planned' | 'booked' | 'departed' | 'arrived',
  ticketNumber?: string
): Promise<TPerjalanan> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const item = MOCK_PERJALANAN.find((p) => p.id === id);
      if (item) {
        const updated: TPerjalanan = {
          ...item,
          status,
          ticketNumber: ticketNumber || item.ticketNumber,
        };
        resolve(updated);
      } else {
        throw new Error('Perjalanan not found');
      }
    }, 500);
  });
};

export const getPerjalananDetail = async (id: string): Promise<TPerjalanan | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const item = MOCK_PERJALANAN.find((p) => p.id === id);
      resolve(item || null);
    }, 500);
  });
};

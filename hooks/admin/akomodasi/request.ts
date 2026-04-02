import { TAkomodasi, TAkomodasiFilters, TAkomodasiForm } from './type';
import { MOCK_AKOMODASI } from './constant';

export const getAkomodasi = async (
  filters?: TAkomodasiFilters
): Promise<{ data: TAkomodasi[]; total: number }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_AKOMODASI];

      if (filters?.search) {
        const search = filters.search.toLowerCase();
        filtered = filtered.filter(
          (item) =>
            item.name.toLowerCase().includes(search) ||
            item.city.toLowerCase().includes(search) ||
            item.description.toLowerCase().includes(search)
        );
      }

      if (filters?.type) {
        filtered = filtered.filter((item) => item.type === filters.type);
      }

      if (filters?.country) {
        filtered = filtered.filter((item) => item.country === filters.country);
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

export const getAkomodasiById = async (id: string): Promise<TAkomodasi | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const item = MOCK_AKOMODASI.find((a) => a.id === id);
      resolve(item || null);
    }, 500);
  });
};

export const createAkomodasi = async (data: TAkomodasiForm): Promise<TAkomodasi> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const typeLabels = {
        asrama: 'Asrama',
        'share-house': 'Share House',
        apartemen: 'Apartemen',
      };
      const newItem: TAkomodasi = {
        id: `ak-${Date.now()}`,
        ...data,
        typeLabel: typeLabels[data.type],
        createdAt: new Date().toISOString(),
      };
      resolve(newItem);
    }, 500);
  });
};

export const updateAkomodasi = async (
  id: string,
  data: Partial<TAkomodasiForm>
): Promise<TAkomodasi> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const item = MOCK_AKOMODASI.find((a) => a.id === id);
      if (item) {
        const typeLabels = {
          asrama: 'Asrama',
          'share-house': 'Share House',
          apartemen: 'Apartemen',
        };
        const updated = {
          ...item,
          ...data,
          typeLabel: data.type ? typeLabels[data.type] : item.typeLabel,
        };
        resolve(updated);
      } else {
        throw new Error('Akomodasi not found');
      }
    }, 500);
  });
};

export const deleteAkomodasi = async (id: string): Promise<void> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 500);
  });
};

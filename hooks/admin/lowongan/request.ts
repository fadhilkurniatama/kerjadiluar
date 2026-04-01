import { MOCK_LOWONGAN, MOCK_LOWONGAN_APPLICANTS } from './constant';
import { TLowongan, TLowonganDetail, TLowonganFilters, TLowonganForm } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getLowongan(
  filters?: TLowonganFilters
): Promise<PaginatedResponse<TLowongan>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_LOWONGAN];

      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter(
          (l) =>
            l.title.toLowerCase().includes(q) ||
            l.company.toLowerCase().includes(q)
        );
      }
      if (filters?.country) {
        filtered = filtered.filter((l) => l.country === filters.country);
      }
      if (filters?.type) {
        filtered = filtered.filter((l) => l.type === filters.type);
      }
      if (filters?.status) {
        filtered = filtered.filter((l) => l.status === filters.status);
      }

      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const start = (page - 1) * limit;
      const paged = filtered.slice(start, start + limit);

      resolve({
        data: paged,
        total: filtered.length,
        page,
        limit,
        totalPages: Math.ceil(filtered.length / limit),
      });
    }, 500);
  });
}

export async function getLowonganById(
  id: string
): Promise<TLowonganDetail | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const found = MOCK_LOWONGAN.find((l) => l.id === id);
      if (!found) {
        resolve(null);
        return;
      }

      const detail: TLowonganDetail = {
        ...found,
        applicants: MOCK_LOWONGAN_APPLICANTS[id] || [],
      };
      resolve(detail);
    }, 500);
  });
}

export async function createLowongan(data: TLowonganForm): Promise<TLowongan> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newLowongan: TLowongan = {
        id: `l-${Date.now()}`,
        ...data,
        postedAt: new Date().toISOString(),
        applicantCount: 0,
      };
      // Add to mock array so it appears in list
      MOCK_LOWONGAN.unshift(newLowongan);
      console.log('Create lowongan:', newLowongan);
      resolve(newLowongan);
    }, 500);
  });
}

export async function updateLowongan(
  id: string,
  data: TLowonganForm
): Promise<TLowongan> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const existing = MOCK_LOWONGAN.find((l) => l.id === id);
      const updated: TLowongan = {
        id,
        ...data,
        postedAt: existing?.postedAt || new Date().toISOString(),
        applicantCount: existing?.applicantCount || 0,
      };
      // Update in mock array
      const index = MOCK_LOWONGAN.findIndex((l) => l.id === id);
      if (index !== -1) {
        MOCK_LOWONGAN[index] = updated;
      }
      console.log('Update lowongan:', updated);
      resolve(updated);
    }, 500);
  });
}

export async function deleteLowongan(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Remove from mock array
      const index = MOCK_LOWONGAN.findIndex((l) => l.id === id);
      if (index !== -1) {
        MOCK_LOWONGAN.splice(index, 1);
      }
      console.log(`Delete lowongan: ${id}`);
      resolve();
    }, 500);
  });
}

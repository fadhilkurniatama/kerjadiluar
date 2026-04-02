import { MOCK_REKRUTMEN, MOCK_REKRUTMEN_PARTICIPANTS } from './constant';
import { TRekrutmen, TRekrutmenDetail, TRekrutmenFilters, TRekrutmenForm } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getRekrutmen(
  filters?: TRekrutmenFilters
): Promise<PaginatedResponse<TRekrutmen>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_REKRUTMEN];

      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter((r) => r.name.toLowerCase().includes(q));
      }
      if (filters?.country) {
        filtered = filtered.filter((r) => r.country === filters.country);
      }
      if (filters?.industry) {
        filtered = filtered.filter((r) => r.industry === filters.industry);
      }
      if (filters?.status) {
        filtered = filtered.filter((r) => r.status === filters.status);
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

export async function getRekrutmenById(
  id: string
): Promise<TRekrutmenDetail | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const found = MOCK_REKRUTMEN.find((r) => r.id === id);
      if (!found) {
        resolve(null);
        return;
      }

      const detail: TRekrutmenDetail = {
        ...found,
        assignedParticipants: MOCK_REKRUTMEN_PARTICIPANTS[id] || [],
      };
      resolve(detail);
    }, 500);
  });
}

export async function createRekrutmen(data: TRekrutmenForm): Promise<TRekrutmen> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newRekrutmen: TRekrutmen = {
        id: `r-${Date.now()}`,
        ...data,
        positions: data.positions.map((pos, idx) => ({
          ...pos,
          id: `pos-${Date.now()}-${idx}`,
          filledSlots: 0,
        })),
        createdAt: new Date().toISOString(),
      };
      // Add to mock array so it appears in list
      MOCK_REKRUTMEN.unshift(newRekrutmen);
      console.log('Create rekrutmen:', newRekrutmen);
      resolve(newRekrutmen);
    }, 500);
  });
}

export async function updateRekrutmen(
  id: string,
  data: TRekrutmenForm
): Promise<TRekrutmen> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const existing = MOCK_REKRUTMEN.find((r) => r.id === id);
      const updated: TRekrutmen = {
        id,
        ...data,
        positions: data.positions.map((pos, idx) => ({
          ...pos,
          id: `pos-${Date.now()}-${idx}`,
          filledSlots: 0,
        })),
        createdAt: existing?.createdAt || new Date().toISOString(),
      };
      // Update in mock array
      const index = MOCK_REKRUTMEN.findIndex((r) => r.id === id);
      if (index !== -1) {
        MOCK_REKRUTMEN[index] = updated;
      }
      console.log('Update rekrutmen:', updated);
      resolve(updated);
    }, 500);
  });
}

export async function deleteRekrutmen(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Remove from mock array
      const index = MOCK_REKRUTMEN.findIndex((r) => r.id === id);
      if (index !== -1) {
        MOCK_REKRUTMEN.splice(index, 1);
      }
      console.log(`Delete rekrutmen: ${id}`);
      resolve();
    }, 500);
  });
}

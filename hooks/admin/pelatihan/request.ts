import { MOCK_PELATIHAN, MOCK_PROGRESS } from './constant';
import {
  TPelatihan,
  TPelatihanFilters,
  TPelatihanDetail,
  TPelatihanForm,
  TPelatihanProgress,
} from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getPelatihan(
  filters?: TPelatihanFilters
): Promise<PaginatedResponse<TPelatihan>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_PELATIHAN];

      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.instructor.toLowerCase().includes(q)
        );
      }
      if (filters?.category) {
        filtered = filtered.filter((p) => p.category === filters.category);
      }
      if (filters?.status) {
        filtered = filtered.filter((p) => p.status === filters.status);
      }
      if (filters?.isFree !== undefined) {
        filtered = filtered.filter((p) => p.isFree === filters.isFree);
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

export async function getPelatihanById(
  id: string
): Promise<TPelatihanDetail | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const found = MOCK_PELATIHAN.find((p) => p.id === id);
      if (!found) {
        resolve(null);
        return;
      }
      const participants = MOCK_PROGRESS[id] || [];
      resolve({
        ...found,
        participants,
      });
    }, 500);
  });
}

export async function createPelatihan(
  data: TPelatihanForm
): Promise<TPelatihan> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // TODO: Replace with real API call
      const newPelatihan: TPelatihan = {
        id: `plt-${Date.now()}`,
        ...data,
        categoryLabel: data.category,
        enrolled: 0,
        createdAt: new Date().toISOString(),
      };
      console.log('Create pelatihan:', newPelatihan);
      resolve(newPelatihan);
    }, 500);
  });
}

export async function updatePelatihan(
  id: string,
  data: TPelatihanForm
): Promise<TPelatihan> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // TODO: Replace with real API call
      const updated: TPelatihan = {
        id,
        ...data,
        categoryLabel: data.category,
        enrolled: 0,
        createdAt: new Date().toISOString(),
      };
      console.log('Update pelatihan:', id, updated);
      resolve(updated);
    }, 500);
  });
}

export async function deletePelatihan(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // TODO: Replace with real API call
      console.log('Delete pelatihan:', id);
      resolve();
    }, 500);
  });
}

export async function getPelatihanProgress(
  pelatihanId: string
): Promise<TPelatihanProgress[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const progress = MOCK_PROGRESS[pelatihanId] || [];
      resolve(progress);
    }, 500);
  });
}

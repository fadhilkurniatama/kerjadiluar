import { MOCK_PELATIHAN, MOCK_PROGRESS, CATEGORY_LABELS } from './constant';
import {
  TPelatihan,
  TPelatihanFilters,
  TPelatihanDetail,
  TPelatihanForm,
  TPelatihanProgress,
} from './type.d';
import { PaginatedResponse } from '@/types/common';

// Mutable mock data untuk development
let mockPelatihanData = [...MOCK_PELATIHAN];
let mockProgressData = { ...MOCK_PROGRESS };

export async function getPelatihan(
  filters?: TPelatihanFilters
): Promise<PaginatedResponse<TPelatihan>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...mockPelatihanData];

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
      const found = mockPelatihanData.find((p) => p.id === id);
      if (!found) {
        resolve(null);
        return;
      }
      const participants = mockProgressData[id] || [];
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
      const newPelatihan: TPelatihan = {
        id: `plt-${Date.now()}`,
        ...data,
        categoryLabel: CATEGORY_LABELS[data.category] || data.category,
        enrolled: 0,
        createdAt: new Date().toISOString(),
      };
      // Add to mock data
      mockPelatihanData.push(newPelatihan);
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
      const index = mockPelatihanData.findIndex((p) => p.id === id);
      if (index !== -1) {
        const updated: TPelatihan = {
          id,
          ...data,
          categoryLabel: CATEGORY_LABELS[data.category] || data.category,
          enrolled: mockPelatihanData[index].enrolled,
          createdAt: mockPelatihanData[index].createdAt,
        };
        // Update mock data
        mockPelatihanData[index] = updated;
        console.log('Update pelatihan:', id, updated);
        resolve(updated);
      } else {
        resolve({
          id,
          ...data,
          categoryLabel: CATEGORY_LABELS[data.category] || data.category,
          enrolled: 0,
          createdAt: new Date().toISOString(),
        });
      }
    }, 500);
  });
}

export async function deletePelatihan(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Remove from mock data
      mockPelatihanData = mockPelatihanData.filter((p) => p.id !== id);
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
      const progress = mockProgressData[pelatihanId] || [];
      resolve(progress);
    }, 500);
  });
}

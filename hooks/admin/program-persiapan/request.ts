import { MOCK_PROGRAM, CATEGORY_LABELS } from './constant';
import { TProgramPersiapan, TProgramFilters, TProgramForm } from './type.d';
import { PaginatedResponse } from '@/types/common';

// Mutable mock data untuk development
let mockProgramData = [...MOCK_PROGRAM];

export async function getProgram(
  filters?: TProgramFilters
): Promise<PaginatedResponse<TProgramPersiapan>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...mockProgramData];

      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter((p) => p.name.toLowerCase().includes(q));
      }
      if (filters?.category) {
        filtered = filtered.filter((p) => p.category === filters.category);
      }
      if (filters?.level) {
        filtered = filtered.filter((p) => p.level === filters.level);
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

export async function getProgramById(
  id: string
): Promise<TProgramPersiapan | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const found = mockProgramData.find((p) => p.id === id) || null;
      resolve(found);
    }, 500);
  });
}

export async function createProgram(
  data: TProgramForm
): Promise<TProgramPersiapan> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newProgram: TProgramPersiapan = {
        id: `prg-${Date.now()}`,
        ...data,
        categoryLabel: CATEGORY_LABELS[data.category] || data.category,
        createdAt: new Date().toISOString(),
      };
      // Add to mock data
      mockProgramData.push(newProgram);
      console.log('Create program:', newProgram);
      resolve(newProgram);
    }, 500);
  });
}

export async function updateProgram(
  id: string,
  data: TProgramForm
): Promise<TProgramPersiapan> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = mockProgramData.findIndex((p) => p.id === id);
      if (index !== -1) {
        const updated: TProgramPersiapan = {
          id,
          ...data,
          categoryLabel: CATEGORY_LABELS[data.category] || data.category,
          createdAt: mockProgramData[index].createdAt,
        };
        // Update mock data
        mockProgramData[index] = updated;
        console.log('Update program:', id, updated);
        resolve(updated);
      } else {
        resolve({
          id,
          ...data,
          categoryLabel: CATEGORY_LABELS[data.category] || data.category,
          createdAt: new Date().toISOString(),
        });
      }
    }, 500);
  });
}

export async function deleteProgram(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Remove from mock data
      mockProgramData = mockProgramData.filter((p) => p.id !== id);
      console.log('Delete program:', id);
      resolve();
    }, 500);
  });
}

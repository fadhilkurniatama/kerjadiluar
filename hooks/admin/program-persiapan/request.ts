import { MOCK_PROGRAM } from './constant';
import { TProgramPersiapan, TProgramFilters, TProgramForm } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getProgram(
  filters?: TProgramFilters
): Promise<PaginatedResponse<TProgramPersiapan>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_PROGRAM];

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
      const found = MOCK_PROGRAM.find((p) => p.id === id) || null;
      resolve(found);
    }, 500);
  });
}

export async function createProgram(
  data: TProgramForm
): Promise<TProgramPersiapan> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // TODO: Replace with real API call
      const newProgram: TProgramPersiapan = {
        id: `prg-${Date.now()}`,
        ...data,
        categoryLabel: data.category,
        createdAt: new Date().toISOString(),
      };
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
      // TODO: Replace with real API call
      const updated: TProgramPersiapan = {
        id,
        ...data,
        categoryLabel: data.category,
        createdAt: new Date().toISOString(),
      };
      console.log('Update program:', id, updated);
      resolve(updated);
    }, 500);
  });
}

export async function deleteProgram(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // TODO: Replace with real API call
      console.log('Delete program:', id);
      resolve();
    }, 500);
  });
}

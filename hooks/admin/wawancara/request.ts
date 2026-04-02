import { MOCK_WAWANCARA } from './constant';
import { TWawancara, TWawancaraFilters, TWawancaraForm } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getWawancara(
  filters?: TWawancaraFilters
): Promise<PaginatedResponse<TWawancara>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_WAWANCARA];

      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter(
          (w) =>
            w.participantName.toLowerCase().includes(q) ||
            w.company.toLowerCase().includes(q) ||
            w.position.toLowerCase().includes(q)
        );
      }
      if (filters?.status) {
        filtered = filtered.filter((w) => w.status === filters.status);
      }
      if (filters?.type) {
        filtered = filtered.filter((w) => w.type === filters.type);
      }
      if (filters?.result) {
        filtered = filtered.filter((w) => w.result === filters.result);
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

export async function getWawancaraById(id: string): Promise<TWawancara | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const found = MOCK_WAWANCARA.find((w) => w.id === id) || null;
      resolve(found);
    }, 500);
  });
}

export async function createWawancara(
  data: TWawancaraForm
): Promise<TWawancara> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newWawancara: TWawancara = {
        ...data,
        id: `w-${Date.now()}`,
        participantName: 'Peserta Baru',
        status: 'scheduled',
        result: 'pending',
        createdAt: new Date().toISOString(),
      };
      resolve(newWawancara);
    }, 500);
  });
}

export async function updateWawancaraResult(
  id: string,
  result: 'passed' | 'failed',
  notes: string
): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // TODO: Replace with real API call
      console.log(`Update wawancara ${id}: result=${result}, notes=${notes}`);
      resolve();
    }, 500);
  });
}

export async function cancelWawancara(
  id: string,
  reason: string
): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // TODO: Replace with real API call
      console.log(`Cancel wawancara ${id}: reason=${reason}`);
      resolve();
    }, 500);
  });
}

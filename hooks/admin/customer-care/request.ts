import { MOCK_TIKETS, MOCK_WELLBEING } from './constant';
import { TTiket, TTiketFilters, TWellbeing, TWellbeingFilters, TTiketStatus } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getTikets(filters?: TTiketFilters): Promise<PaginatedResponse<TTiket>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_TIKETS];
      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter(
          (t) => t.subject.toLowerCase().includes(q) || t.participantName.toLowerCase().includes(q)
        );
      }
      if (filters?.status) filtered = filtered.filter((t) => t.status === filters.status);
      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const start = (page - 1) * limit;
      resolve({ data: filtered.slice(start, start + limit), total: filtered.length, page, limit, totalPages: Math.ceil(filtered.length / limit) });
    }, 500);
  });
}

export async function updateTiketStatus(id: string, status: TTiketStatus, assignedTo?: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => { console.log(`Update tiket ${id}: ${status}`, assignedTo); resolve(); }, 500);
  });
}

export async function getWellbeing(filters?: TWellbeingFilters): Promise<PaginatedResponse<TWellbeing>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_WELLBEING];
      if (filters?.needsFollowUp !== undefined) filtered = filtered.filter((w) => w.needsFollowUp === filters.needsFollowUp);
      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const start = (page - 1) * limit;
      resolve({ data: filtered.slice(start, start + limit), total: filtered.length, page, limit, totalPages: Math.ceil(filtered.length / limit) });
    }, 500);
  });
}

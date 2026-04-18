import { MOCK_REPATRIASI, MOCK_EXIT_INTERVIEWS, MOCK_ALUMNI } from './constant';
import { TRepatriasi, TRepatirasFilters, TRepatirasStatus, TExitInterview, TAlumni } from './type.d';
import { PaginatedResponse } from '@/types/common';

export async function getRepatriasi(filters?: TRepatirasFilters): Promise<PaginatedResponse<TRepatriasi>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_REPATRIASI];
      if (filters?.status) filtered = filtered.filter((r) => r.status === filters.status);
      if (filters?.country) filtered = filtered.filter((r) => r.country === filters.country);
      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const start = (page - 1) * limit;
      resolve({ data: filtered.slice(start, start + limit), total: filtered.length, page, limit, totalPages: Math.ceil(filtered.length / limit) });
    }, 500);
  });
}

export async function updateRepatirasStatus(id: string, status: TRepatirasStatus, ticketInfo?: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => { console.log(`Update repatriasi ${id}: ${status}`, ticketInfo); resolve(); }, 500);
  });
}

export async function getExitInterviews(): Promise<TExitInterview[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_EXIT_INTERVIEWS), 500);
  });
}

export async function getAlumni(): Promise<TAlumni[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_ALUMNI), 500);
  });
}

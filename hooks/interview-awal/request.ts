import { MOCK_INTERVIEWS } from './constant';
import { TInterview, TInterviewFilters } from './type.d';

let mockData = [...MOCK_INTERVIEWS];

export async function getInterviews(
  filters?: TInterviewFilters
): Promise<TInterview[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...mockData];

      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter(
          (i) =>
            i.lowonganTitle.toLowerCase().includes(q) ||
            i.company.toLowerCase().includes(q)
        );
      }
      if (filters?.status)
        filtered = filtered.filter((i) => i.status === filters.status);
      if (filters?.result)
        filtered = filtered.filter((i) => i.result === filters.result);
      if (filters?.type)
        filtered = filtered.filter((i) => i.type === filters.type);

      resolve(filtered);
    }, 500);
  });
}

export async function getInterviewById(id: string): Promise<TInterview | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockData.find((i) => i.id === id) || null);
    }, 500);
  });
}

export async function confirmInterview(id: string): Promise<TInterview> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const idx = mockData.findIndex((i) => i.id === id);
      if (idx === -1) return reject(new Error('Interview tidak ditemukan'));
      mockData[idx] = {
        ...mockData[idx],
        status: 'confirmed',
        confirmedAt: new Date().toISOString(),
      };
      resolve(mockData[idx]);
    }, 500);
  });
}

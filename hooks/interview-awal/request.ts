import { TInterview, TInterviewFilters } from './type.d';
import { MOCK_INTERVIEWS } from './constant';

export async function getInterviews(filters?: TInterviewFilters): Promise<TInterview[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  let data = [...MOCK_INTERVIEWS];
  if (filters?.search) {
    const q = filters.search.toLowerCase();
    data = data.filter(
      (i) =>
        i.lowonganTitle.toLowerCase().includes(q) ||
        i.company.toLowerCase().includes(q)
    );
  }
  if (filters?.status) data = data.filter((i) => i.status === filters.status);
  if (filters?.result) data = data.filter((i) => i.result === filters.result);
  if (filters?.type) data = data.filter((i) => i.type === filters.type);
  return data;
}

export async function getInterviewById(id: string): Promise<TInterview | null> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return MOCK_INTERVIEWS.find((i) => i.id === id) ?? null;
}

export async function confirmInterview(id: string): Promise<TInterview> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const interview = MOCK_INTERVIEWS.find((i) => i.id === id);
  if (!interview) throw new Error('Interview not found');
  return { ...interview, status: 'confirmed', confirmedAt: new Date().toISOString() };
}

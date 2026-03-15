import { MOCK_PARTICIPANTS } from './constant';
import { TParticipant, TParticipantFilters } from './type.d';
import { PaginatedResponse, DocumentStatus } from '../../types/common';
import { PipelineStep } from '../../types/pipeline';

export async function getParticipants(
  filters?: TParticipantFilters
): Promise<PaginatedResponse<TParticipant>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...MOCK_PARTICIPANTS];

      if (filters?.search) {
        const q = filters.search.toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.email.toLowerCase().includes(q)
        );
      }
      if (filters?.stage) {
        filtered = filtered.filter((p) => p.stage === filters.stage);
      }
      if (filters?.country) {
        filtered = filtered.filter((p) => p.country === filters.country);
      }
      if (filters?.paket) {
        filtered = filtered.filter((p) => p.paket === filters.paket);
      }
      if (filters?.status) {
        filtered = filtered.filter((p) => p.status === filters.status);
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

export async function getParticipantById(
  id: string
): Promise<TParticipant | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const found = MOCK_PARTICIPANTS.find((p) => p.id === id) || null;
      resolve(found);
    }, 500);
  });
}

export async function updateParticipantStatus(
  id: string,
  newStage: PipelineStep,
  reason?: string
): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // TODO: Replace with real API call
      console.log(`Update participant ${id} to stage ${newStage}. Reason: ${reason}`);
      resolve();
    }, 500);
  });
}

export async function verifyDocument(
  docId: string,
  status: DocumentStatus,
  notes?: string
): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // TODO: Replace with real API call
      console.log(`Verify document ${docId}: ${status}. Notes: ${notes}`);
      resolve();
    }, 500);
  });
}

import {
  TMatching,
  TCVReview,
  TMatchingFilters,
  PaginatedResponse,
} from './type';
import { MOCK_MATCHING_DATA, MOCK_CV_REVIEWS } from './constant';

export async function getMatchingResults(
  filters?: TMatchingFilters
): Promise<PaginatedResponse<TMatching>> {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filteredData = [...MOCK_MATCHING_DATA];

      // Apply filters
      if (filters?.search) {
        const searchLower = filters.search.toLowerCase();
        filteredData = filteredData.filter(
          (item) =>
            item.participantName.toLowerCase().includes(searchLower) ||
            item.lowonganTitle.toLowerCase().includes(searchLower) ||
            item.company.toLowerCase().includes(searchLower)
        );
      }

      if (filters?.status) {
        filteredData = filteredData.filter(
          (item) => item.status === filters.status
        );
      }

      if (filters?.minScore) {
        filteredData = filteredData.filter(
          (item) => item.score >= filters.minScore!
        );
      }

      // Pagination
      const page = filters?.page || 1;
      const limit = filters?.limit || 10;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedData = filteredData.slice(startIndex, endIndex);

      resolve({
        data: paginatedData,
        total: filteredData.length,
        page,
        limit,
        totalPages: Math.ceil(filteredData.length / limit),
      });
    }, 500);
  });
}

export async function getCVReviews(): Promise<TCVReview[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...MOCK_CV_REVIEWS]);
    }, 500);
  });
}

export async function approveMatch(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const matchIndex = MOCK_MATCHING_DATA.findIndex((item) => item.id === id);
      if (matchIndex !== -1) {
        MOCK_MATCHING_DATA[matchIndex].status = 'approved';
        MOCK_MATCHING_DATA[matchIndex].reviewedBy = 'Admin Current';
        MOCK_MATCHING_DATA[matchIndex].reviewedAt = new Date().toISOString();
      }
      resolve();
    }, 500);
  });
}

export async function rejectMatch(id: string, reason: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const matchIndex = MOCK_MATCHING_DATA.findIndex((item) => item.id === id);
      if (matchIndex !== -1) {
        MOCK_MATCHING_DATA[matchIndex].status = 'rejected';
        MOCK_MATCHING_DATA[matchIndex].reviewedBy = 'Admin Current';
        MOCK_MATCHING_DATA[matchIndex].reviewedAt = new Date().toISOString();
      }
      console.log(`Match ${id} rejected with reason: ${reason}`);
      resolve();
    }, 500);
  });
}

export async function reviewCV(
  id: string,
  score: number,
  notes: string
): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const cvIndex = MOCK_CV_REVIEWS.findIndex((item) => item.id === id);
      if (cvIndex !== -1) {
        MOCK_CV_REVIEWS[cvIndex].score = score;
        MOCK_CV_REVIEWS[cvIndex].notes = notes;
        MOCK_CV_REVIEWS[cvIndex].status = 'reviewed';
        MOCK_CV_REVIEWS[cvIndex].reviewedBy = 'Admin Current';
      }
      resolve();
    }, 500);
  });
}

export async function overrideMatch(
  participantId: string,
  lowonganId: string
): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Create new matching entry
      const newMatch: TMatching = {
        id: `override-${Date.now()}`,
        participantId,
        participantName: `Participant ${participantId}`,
        participantEmail: `participant${participantId}@email.com`,
        lowonganId,
        lowonganTitle: `Job ${lowonganId}`,
        company: 'Manual Assignment',
        score: 100, // Manual override gets perfect score
        criteria: {
          bahasa: 100,
          skill: 100,
          experience: 100,
          contractType: 100,
          salary: 100,
        },
        status: 'approved',
        reviewedBy: 'Admin Current',
        reviewedAt: new Date().toISOString(),
      };

      MOCK_MATCHING_DATA.unshift(newMatch);
      console.log(
        `Manual match created: Participant ${participantId} -> Job ${lowonganId}`
      );
      resolve();
    }, 500);
  });
}

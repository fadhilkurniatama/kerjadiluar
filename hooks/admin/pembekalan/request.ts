import { MOCK_PEMBEKALAN, MOCK_PEMBEKALAN_PROGRESS } from './constant';
import {
  TPembekalan,
  TPembekalanDetail,
  TPembekalanForm,
  TPembekalanProgress,
} from './type.d';

// Mutable mock data untuk development
let mockPembekalanData = [...MOCK_PEMBEKALAN];
let mockProgressData = { ...MOCK_PEMBEKALAN_PROGRESS };

export async function getPembekalan(): Promise<TPembekalan[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...mockPembekalanData]);
    }, 500);
  });
}

export async function getPembekalanById(
  id: string
): Promise<TPembekalanDetail | null> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const found = mockPembekalanData.find((p) => p.id === id);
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

export async function createPembekalan(
  data: TPembekalanForm
): Promise<TPembekalan> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newPembekalan: TPembekalan = {
        id: `pbk-${Date.now()}`,
        title: data.title,
        description: data.description,
        modules: data.modules.map((m, idx) => ({
          id: `mod-${Date.now()}-${idx}`,
          ...m,
        })),
        status: data.status,
        createdAt: new Date().toISOString(),
      };
      // Add to mock data
      mockPembekalanData.push(newPembekalan);
      console.log('Create pembekalan:', newPembekalan);
      resolve(newPembekalan);
    }, 500);
  });
}

export async function updatePembekalan(
  id: string,
  data: TPembekalanForm
): Promise<TPembekalan> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = mockPembekalanData.findIndex((p) => p.id === id);
      if (index !== -1) {
        const updated: TPembekalan = {
          id,
          title: data.title,
          description: data.description,
          modules: data.modules.map((m, idx) => ({
            id: `mod-${Date.now()}-${idx}`,
            ...m,
          })),
          status: data.status,
          createdAt: mockPembekalanData[index].createdAt,
        };
        // Update mock data
        mockPembekalanData[index] = updated;
        console.log('Update pembekalan:', id, updated);
        resolve(updated);
      } else {
        resolve({
          id,
          title: data.title,
          description: data.description,
          modules: data.modules.map((m, idx) => ({
            id: `mod-${Date.now()}-${idx}`,
            ...m,
          })),
          status: data.status,
          createdAt: new Date().toISOString(),
        });
      }
    }, 500);
  });
}

export async function deletePembekalan(id: string): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Remove from mock data
      mockPembekalanData = mockPembekalanData.filter((p) => p.id !== id);
      console.log('Delete pembekalan:', id);
      resolve();
    }, 500);
  });
}

export async function getPembekalanProgress(
  pembekalanId: string
): Promise<TPembekalanProgress[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const progress = mockProgressData[pembekalanId] || [];
      resolve(progress);
    }, 500);
  });
}
